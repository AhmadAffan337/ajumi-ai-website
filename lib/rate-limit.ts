import { getRedis } from "./redis";

type Limits = { max: number; windowMs: number };

/**
 * Limits hits per key. Counts live in Redis when it is configured, so the limit holds across all
 * server instances (on Vercel there are many). Without Redis, or if it fails, each instance counts alone.
 */
export function createRateLimiter({ name, max, windowMs }: Limits & { name: string }) {
  const memory = createMemoryRateLimiter({ max, windowMs });

  return {
    /** Records a hit for `key` and returns true if it is over the limit. */
    async isLimited(key: string): Promise<boolean> {
      const redis = getRedis();
      if (!redis) return memory.isLimited(key);
      try {
        // Fixed windows: two commands per hit, which keeps us well inside the free plan.
        const redisKey = `ratelimit:${name}:${key}:${Math.floor(Date.now() / windowMs)}`;
        const [count] = await redis.pipeline().incr(redisKey).pexpire(redisKey, windowMs).exec<[number, number]>();
        return count > max;
      } catch (err) {
        console.error("[rate-limit] Redis failed, counting in memory:", err instanceof Error ? err.message : err);
        return memory.isLimited(key);
      }
    },
  };
}

/** Sliding window, in memory, per server process. */
export function createMemoryRateLimiter({ max, windowMs, maxKeys = 5000 }: Limits & { maxKeys?: number }) {
  const hits = new Map<string, number[]>();

  return {
    /** Records a hit for `key` and returns true if it is over the limit. */
    isLimited(key: string, now = Date.now()): boolean {
      const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
      if (recent.length >= max) {
        hits.set(key, recent);
        return true;
      }
      recent.push(now);
      hits.set(key, recent);

      // Keep the map from growing forever.
      if (hits.size > maxKeys) {
        for (const [k, times] of hits) {
          if (times.every((t) => now - t >= windowMs)) hits.delete(k);
        }
      }
      return false;
    },
  };
}

export function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return req.headers.get("x-real-ip") ?? "unknown";
}
