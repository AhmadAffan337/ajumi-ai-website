import { CANDIDATE_K, CONCEPT_BOOST, CONTACT_PATH, MAX_SOURCES, MIN_SCORE, TOP_K } from "./config";
import type { LLMMessage } from "./llm/provider";
import { buildMessages, retrievalQuery } from "./prompt";
import type { ChatMessage, Source } from "./protocol";
import { detectConcepts, expandQuery, type Concept } from "./query";
import type { Retriever } from "./retriever";
import { smallTalkReply } from "./smalltalk";
import { normalizeQuestion } from "./suggested-questions";
import type { RetrievedChunk, SuggestedAnswer } from "./types";

export const CONTACT_SOURCE: Source = { url: CONTACT_PATH, title: "Contact us" };

export const NOT_FOUND_ANSWER =
  "I couldn't find that on our website, so I don't want to guess. Our team can answer it directly. Reach out through the contact page and we'll get back to you.";

export const UNAVAILABLE_ANSWER =
  "Sorry, I can't answer right now. Please try again in a minute, or reach out through our contact page and our team will help.";

export type AnswerPlan =
  /** Ready-made answer: a suggested question or small talk (no retrieval or LLM call). */
  | { kind: "cached"; text: string; sources: Source[] }
  /** Nothing relevant on the site: don't call the LLM, point to contact instead. */
  | { kind: "not_found"; text: string; sources: Source[]; topScore: number }
  /** Ask the LLM with retrieved context. */
  | { kind: "llm"; messages: LLMMessage[]; sources: Source[]; chunks: RetrievedChunk[] };

export function toSources(chunks: RetrievedChunk[]): Source[] {
  const seen = new Set<string>();
  const sources: Source[] = [];
  for (const chunk of chunks) {
    if (seen.has(chunk.url)) continue;
    seen.add(chunk.url);
    sources.push({ url: chunk.url, title: chunk.title });
    if (sources.length >= MAX_SOURCES) break;
  }
  return sources;
}

/**
 * Re-rank candidates: chunks from pages that answer a recognised concept (e.g. /pricing for
 * "what do you charge?") get a small boost. Scores used for the MIN_SCORE check stay unboosted.
 */
export function rerank(chunks: RetrievedChunk[], concepts: Concept[], k = TOP_K): RetrievedChunk[] {
  const boostFor = new Map<string, number>();
  for (const concept of concepts) {
    const boost = concept.kind === "intent" ? CONCEPT_BOOST : CONCEPT_BOOST / 2;
    for (const path of concept.boostPaths) boostFor.set(path, Math.max(boostFor.get(path) ?? 0, boost));
  }
  const rank = (c: RetrievedChunk) => c.score + (boostFor.get(c.url) ?? 0);
  return [...chunks].sort((a, b) => rank(b) - rank(a)).slice(0, k);
}

export function findCachedAnswer(question: string, cache: SuggestedAnswer[]): SuggestedAnswer | undefined {
  const key = normalizeQuestion(question);
  return cache.find((s) => normalizeQuestion(s.question) === key);
}

/**
 * Finds the passages that answer the latest question. Searches with the question as asked and,
 * if we recognise its topics, rephrased in the site's vocabulary; then re-ranks by concept.
 * Shared with scripts/eval-chat-retrieval.ts so the eval measures exactly what visitors get.
 */
export async function retrieveRelevant(history: ChatMessage[], retriever: Retriever, minScore = MIN_SCORE) {
  const query = retrievalQuery(history);
  const concepts = detectConcepts(query);
  const expanded = expandQuery(query, concepts);
  const retrieved = await retriever.retrieve(expanded ? [query, expanded] : query, CANDIDATE_K);
  return {
    relevant: rerank(
      retrieved.filter((c) => c.score >= minScore),
      concepts
    ),
    topScore: retrieved[0]?.score ?? 0,
    concepts,
  };
}

/** Decides how to answer, without calling the LLM. Pure apart from retrieval, so it is easy to test. */
export async function planAnswer(
  history: ChatMessage[],
  deps: { retriever: Retriever; cache?: SuggestedAnswer[]; minScore?: number }
): Promise<AnswerPlan> {
  const minScore = deps.minScore ?? MIN_SCORE;
  const last = history[history.length - 1];

  // Cached answers only make sense as the opening question; later on, context matters.
  const isFirstQuestion = history.filter((m) => m.role === "user").length === 1;
  if (isFirstQuestion && deps.cache) {
    const cached = findCachedAnswer(last.content, deps.cache);
    if (cached) return { kind: "cached", text: cached.answer, sources: cached.sources };
  }

  const smallTalk = smallTalkReply(last.content);
  if (smallTalk) return { kind: "cached", text: smallTalk, sources: [] };

  const { relevant, topScore, concepts } = await retrieveRelevant(history, deps.retriever, minScore);

  if (relevant.length === 0) {
    return { kind: "not_found", text: NOT_FOUND_ANSWER, sources: [CONTACT_SOURCE], topScore };
  }

  return {
    kind: "llm",
    messages: buildMessages(history, relevant, concepts),
    sources: toSources(relevant),
    chunks: relevant,
  };
}
