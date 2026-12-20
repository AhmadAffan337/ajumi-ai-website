import path from "node:path";
import { EMBEDDING_MODELS } from "../config";
import type { Embedder } from "../embedder";

const { model, pooling, queryPrefix, minScore } = EMBEDDING_MODELS.local;

type FeatureExtractor = (
  texts: string[],
  options: { pooling: "mean" | "cls"; normalize: boolean }
) => Promise<{ tolist(): number[][] }>;

let extractorPromise: Promise<FeatureExtractor> | null = null;

async function getExtractor(): Promise<FeatureExtractor> {
  if (!extractorPromise) {
    extractorPromise = (async () => {
      const { pipeline, env } = await import("@huggingface/transformers");
      // Downloaded once on first use, then served from disk.
      env.cacheDir = path.join(process.cwd(), ".cache", "transformers");
      const extractor = await pipeline("feature-extraction", model, { dtype: "q8" });
      return extractor as unknown as FeatureExtractor;
    })().catch((err) => {
      extractorPromise = null; // allow a retry on the next request
      throw err;
    });
  }
  return extractorPromise;
}

/** Free, local embeddings via transformers.js. Needs a writable disk, so not for Vercel. */
export const localEmbedder: Embedder = {
  model,
  minScore,
  async embed(texts, kind) {
    if (texts.length === 0) return [];
    const extractor = await getExtractor();
    const inputs = kind === "query" ? texts.map((t) => queryPrefix + t) : texts;
    const output = await extractor(inputs, { pooling, normalize: true });
    return output.tolist();
  },
};
