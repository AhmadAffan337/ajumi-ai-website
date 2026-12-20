import { EMBEDDING_MODELS } from "./config";
import { geminiEmbedder } from "./embedders/gemini";
import { localEmbedder } from "./embedders/local";

/** "query" = a visitor's question, "passage" = site content being indexed. Models embed them differently. */
export type EmbedKind = "query" | "passage";

export interface Embedder {
  readonly model: string;
  /** Below this similarity a chunk doesn't count as an answer. Differs per model. */
  readonly minScore: number;
  /** Returns one L2-normalized vector per text, in order. */
  embed(texts: string[], kind: EmbedKind): Promise<number[][]>;
}

/** The embedder that built an index must also embed the questions: vectors of different models don't compare. */
export function embedderForIndex(indexModel: string): Embedder {
  return indexModel === EMBEDDING_MODELS.local.model ? localEmbedder : geminiEmbedder;
}

/** For building a new index: hosted when a key is set, otherwise local. */
export function preferredEmbedder(): Embedder {
  return process.env.GEMINI_API_KEY ? geminiEmbedder : localEmbedder;
}
