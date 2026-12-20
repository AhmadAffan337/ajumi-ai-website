import { Redis } from "@upstash/redis";

const TIMEOUT_MS = 3000;

let client: Redis | null = null;

/**
 * Shared storage for rate limits and SEO edits (Upstash Redis, free plan), or null when not configured.
 * The KV_* names are the ones Vercel's Upstash integration sets.
 */
export function getRedis(): Redis | null {
  const url = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  client ??= new Redis({
    url,
    token,
    retry: { retries: 1 },
    // As a function, every request gets its own timeout and a timed-out one throws.
    signal: () => AbortSignal.timeout(TIMEOUT_MS),
    enableTelemetry: false,
  });
  return client;
}
