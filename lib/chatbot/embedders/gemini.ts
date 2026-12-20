import { EMBEDDING_ATTEMPTS, EMBEDDING_MODELS, EMBEDDING_TIMEOUT_MS, getLLMConfig } from "../config";
import type { Embedder, EmbedKind } from "../embedder";
import { assertOk, LLMError } from "../llm/provider";
import { normalize } from "../vector";

const { model, dimensions, minScore } = EMBEDDING_MODELS.gemini;
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${model}:batchEmbedContents`;

/** gemini-embedding-2 has no task type setting; it expects these prefixes instead. */
function withPrefix(text: string, kind: EmbedKind): string {
  // Passages already start with their page title and heading (see embeddingInput in chunker.ts).
  return kind === "query" ? `task: search result | query: ${text}` : `title: none | text: ${text}`;
}

/** Retries dropped connections, timeouts and server errors. Other responses (bad key, quota) are returned as they are. */
async function post(init: RequestInit, timeoutMs: number): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    const lastAttempt = attempt >= EMBEDDING_ATTEMPTS;
    try {
      const res = await fetch(ENDPOINT, { ...init, method: "POST", signal: AbortSignal.timeout(timeoutMs) });
      if (res.status < 500 || lastAttempt) return res;
    } catch (err) {
      if (lastAttempt) throw err;
    }
  }
}

/**
 * Hosted Google Gemini embeddings, free tier. https://aistudio.google.com
 * Note: Google may use free-tier content to improve its products.
 */
export const geminiEmbedder: Embedder = {
  model,
  minScore,
  async embed(texts, kind) {
    if (texts.length === 0) return [];
    const { apiKey } = getLLMConfig().gemini;
    if (!apiKey) throw new LLMError("gemini-embedding", null, "GEMINI_API_KEY is not set.");

    const init = {
      headers: { "x-goog-api-key": apiKey, "Content-Type": "application/json" },
      body: JSON.stringify({
        // One request per text: several parts in one request would be merged into a single vector.
        requests: texts.map((text) => ({
          model: `models/${model}`,
          content: { parts: [{ text: withPrefix(text, kind) }] },
          outputDimensionality: dimensions,
        })),
      }),
    };
    const res = await post(init, EMBEDDING_TIMEOUT_MS[kind]);
    await assertOk("gemini-embedding", res);

    const vectors = ((await res.json()) as { embeddings?: { values?: number[] }[] }).embeddings ?? [];
    if (vectors.length !== texts.length || vectors.some((v) => v.values?.length !== dimensions)) {
      throw new LLMError("gemini-embedding", res.status, "Unexpected response shape.");
    }
    return vectors.map((v) => normalize(v.values!));
  },
};
