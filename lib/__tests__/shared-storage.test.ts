import { beforeEach, describe, expect, it, vi } from "vitest";
import defaults from "@/data/seo.defaults.json";

const store = vi.hoisted(() => ({ redis: null as unknown }));
vi.mock("@/lib/redis", () => ({ getRedis: () => store.redis }));
// Outside Next.js there is no cache to write to: call straight through.
vi.mock("next/cache", () => ({ unstable_cache: (fn: unknown) => fn }));

import { createRateLimiter } from "@/lib/rate-limit";
import { getAllSeoData, getSeoById, updateSeoEntry } from "@/lib/seoStore";

function fakeRedis() {
  const counts = new Map<string, number>();
  const hash: Record<string, unknown> = {};
  return {
    pipeline() {
      let count = 0;
      const p = {
        incr(key: string) {
          count = (counts.get(key) ?? 0) + 1;
          counts.set(key, count);
          return p;
        },
        pexpire: () => p,
        exec: async () => [count, 1],
      };
      return p;
    },
    hgetall: async () => (Object.keys(hash).length ? hash : null),
    hset: async (_key: string, fields: Record<string, unknown>) => Object.assign(hash, fields),
  };
}

beforeEach(() => {
  store.redis = fakeRedis();
  vi.unstubAllEnvs();
});

describe("createRateLimiter", () => {
  it("shares counts between server instances through Redis", async () => {
    const a = createRateLimiter({ name: "t", max: 2, windowMs: 3_600_000 });
    const b = createRateLimiter({ name: "t", max: 2, windowMs: 3_600_000 });
    expect(await a.isLimited("ip")).toBe(false);
    expect(await b.isLimited("ip")).toBe(false);
    expect(await a.isLimited("ip")).toBe(true);
    expect(await a.isLimited("other")).toBe(false);
  });

  it("still limits when Redis is down", async () => {
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    store.redis = {
      pipeline: () => {
        throw new Error("down");
      },
    };
    const limiter = createRateLimiter({ name: "t", max: 1, windowMs: 60_000 });
    expect(await limiter.isLimited("ip")).toBe(false);
    expect(await limiter.isLimited("ip")).toBe(true);
    error.mockRestore();
  });
});

describe("SEO store", () => {
  it("serves the defaults until a page is edited, then overlays only that page", async () => {
    expect(await getAllSeoData()).toEqual(defaults);
    const about = (await getSeoById("about"))!;
    await updateSeoEntry({ ...about, title: "New title" });
    expect((await getSeoById("about"))?.title).toBe("New title");
    expect(await getSeoById("home")).toEqual(defaults.find((p) => p.id === "home"));
    expect(await getAllSeoData()).toHaveLength(defaults.length);
  });

  it("refuses to save on Vercel without Redis", async () => {
    store.redis = null;
    vi.stubEnv("VERCEL", "1");
    await expect(updateSeoEntry(defaults[0])).rejects.toThrow(/Upstash Redis/);
  });

  it("ships the production domain only", () => {
    expect(JSON.stringify(defaults)).not.toMatch(/https?:\/\/(www\.)?ajumi\.ai/);
  });
});
