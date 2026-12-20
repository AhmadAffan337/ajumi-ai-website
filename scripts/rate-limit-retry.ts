import type { Embedder } from "@/lib/chatbot/embedder";

const RETRIES = 4;
const WAIT_MS = 20_000;

/** Free tiers limit requests and tokens per minute, so wait and retry instead of giving up. */
export async function retryWhenRateLimited<T>(label: string, run: () => Promise<T>): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    try {
      return await run();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      if (attempt >= RETRIES || !/\b429\b|rate limit/i.test(message)) throw err;
      console.warn(`\n  … ${label}: rate limited, retrying in ${WAIT_MS / 1000}s`);
      await new Promise((r) => setTimeout(r, WAIT_MS));
    }
  }
}

/** For scripts: waits out rate limits and never embeds the same text twice. */
export function patientEmbedder(embedder: Embedder): Embedder {
  const cache = new Map<string, number[]>();
  return {
    ...embedder,
    async embed(texts, kind) {
      const missing = [...new Set(texts)].filter((t) => !cache.has(`${kind}:${t}`));
      if (missing.length > 0) {
        const vectors = await retryWhenRateLimited("embedding", () => embedder.embed(missing, kind));
        missing.forEach((t, i) => cache.set(`${kind}:${t}`, vectors[i]));
      }
      return texts.map((t) => cache.get(`${kind}:${t}`)!);
    },
  };
}
