/**
 * Every chatbot tuning knob lives here so behaviour can be changed in one place.
 * Server-only values (API keys, model names) are read lazily from process.env.
 */

export const SITE_NAME = "Ajumi AI";
export const CONTACT_PATH = "/contact";

/* ---------- Retrieval ---------- */

/**
 * Embedding models the bot can search with. The index records which one built it, and the chatbot
 * always answers with that same model, so switching means re-running `npm run chat:index`.
 *
 * minScore: the best chunk must score at least this (cosine similarity), or the bot says it doesn't
 * know without calling the LLM. Every model has its own score range; tune with `npm run chat:eval`.
 */
export const EMBEDDING_MODELS = {
  /** Hosted, free tier, works on Vercel. Used whenever GEMINI_API_KEY is set. */
  gemini: {
    model: "gemini-embedding-2",
    dimensions: 768,
    // From `npm run chat:eval`: off-topic questions score up to 0.62, on-topic ones 0.70 and above.
    minScore: 0.66,
  },
  /**
   * Runs on this machine via transformers.js: no API key, ~34 MB download. Not for Vercel, where the
   * disk is read-only. bge scores are compressed: off-topic ~0.45-0.53, on-topic >= ~0.62.
   */
  local: {
    model: "Xenova/bge-small-en-v1.5",
    pooling: "cls" as "cls" | "mean",
    /** bge models expect this instruction in front of search queries (not in front of passages). */
    queryPrefix: "Represent this sentence for searching relevant passages: ",
    minScore: 0.58,
  },
};
/**
 * Time allowed per attempt at hosted embeddings. A question normally takes ~0.5 s and a visitor is
 * waiting, so a hanging connection is dropped early and tried once more.
 */
export const EMBEDDING_TIMEOUT_MS = { query: 4_000, passage: 30_000 };
export const EMBEDDING_ATTEMPTS = 2;

/** Chunks passed to the LLM per question. */
export const TOP_K = 6;
/** Chunks fetched before re-ranking (concept boosts can move lower ones into the top TOP_K). */
export const CANDIDATE_K = 20;
/**
 * Added to the score of chunks from pages that answer a recognised concept
 * (e.g. /pricing when someone asks about cost, fees or budget). See query.ts.
 */
export const CONCEPT_BOOST = 0.04;
/** Max source links shown under an answer. */
export const MAX_SOURCES = 3;

/* ---------- Chunking ---------- */

export const CHUNK_MAX_CHARS = 1200;
/** Sections shorter than this are merged into the previous chunk. */
export const CHUNK_MIN_CHARS = 200;
/** Chunks shorter than this are dropped as noise ("Learn more", etc). */
export const CHUNK_DROP_BELOW_CHARS = 40;

/* ---------- Request limits ---------- */

export const MAX_QUESTION_CHARS = 500;
export const MAX_ASSISTANT_MESSAGE_CHARS = 4000;
/** Previous messages (user + assistant) sent to the LLM for follow-up questions. */
export const MAX_HISTORY_MESSAGES = 6;
export const MAX_ANSWER_TOKENS = 700;
export const LLM_TIMEOUT_MS = 20_000;

export const RATE_LIMIT_MAX = 20;
export const RATE_LIMIT_WINDOW_MS = 5 * 60 * 1000;

/* ---------- LLM providers (free tiers) ---------- */

export function getLLMConfig() {
  return {
    groq: {
      apiKey: process.env.GROQ_API_KEY ?? "",
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
    },
    gemini: {
      apiKey: process.env.GEMINI_API_KEY ?? "",
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
    },
  };
}
