import { afterEach, describe, expect, it, vi } from "vitest";
import { EMBEDDING_MODELS } from "../config";
import { embedderForIndex, preferredEmbedder } from "../embedder";
import { geminiEmbedder } from "../embedders/gemini";

const { dimensions, model } = EMBEDDING_MODELS.gemini;
const vector = (first: number) => [first, ...new Array(dimensions - 1).fill(0)];

function mockFetch(body: unknown, status = 200) {
  const fetchMock = vi.fn(async (_url: string, _init: RequestInit) => new Response(JSON.stringify(body), { status }));
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

describe("geminiEmbedder", () => {
  it("sends one request per text with the right prefix and normalizes the vectors", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    const fetchMock = mockFetch({ embeddings: [{ values: vector(2) }, { values: vector(-4) }] });

    const result = await geminiEmbedder.embed(["seo cost", "fees"], "query");

    expect(result).toEqual([vector(1), vector(-1).map((x) => x + 0)]);
    const [url, init] = fetchMock.mock.calls[0];
    expect(url).not.toContain("test-key");
    const { requests } = JSON.parse(init.body as string);
    expect(requests).toHaveLength(2);
    expect(requests[0]).toEqual({
      model: `models/${model}`,
      content: { parts: [{ text: "task: search result | query: seo cost" }] },
      outputDimensionality: dimensions,
    });
  });

  it("marks site content as a document", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    const fetchMock = mockFetch({ embeddings: [{ values: vector(1) }] });
    await geminiEmbedder.embed(["Pricing\nFrom $500"], "passage");
    expect(fetchMock.mock.calls[0][1].body).toContain("title: none | text: Pricing");
  });

  it("fails clearly without a key, on API errors and on incomplete answers", async () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    await expect(geminiEmbedder.embed(["x"], "query")).rejects.toThrow(/GEMINI_API_KEY/);

    vi.stubEnv("GEMINI_API_KEY", "test-key");
    mockFetch({ error: "quota" }, 429);
    await expect(geminiEmbedder.embed(["x"], "query")).rejects.toThrow(/429/);
    mockFetch({ embeddings: [] });
    await expect(geminiEmbedder.embed(["x"], "query")).rejects.toThrow(/Unexpected response/);
  });
});

describe("geminiEmbedder retries", () => {
  const ok = () => new Response(JSON.stringify({ embeddings: [{ values: vector(1) }] }));

  it("tries once more after a dropped connection or a server error", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    const dropped = vi.fn().mockRejectedValueOnce(new TypeError("fetch failed")).mockImplementation(async () => ok());
    vi.stubGlobal("fetch", dropped);
    expect(await geminiEmbedder.embed(["x"], "query")).toEqual([vector(1)]);
    const serverError = vi.fn().mockResolvedValueOnce(new Response("busy", { status: 503 })).mockImplementation(async () => ok());
    vi.stubGlobal("fetch", serverError);
    expect(await geminiEmbedder.embed(["x"], "query")).toEqual([vector(1)]);
  });

  it("gives up after the second failure and doesn't retry when over quota", async () => {
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    const down = vi.fn().mockRejectedValue(new TypeError("fetch failed"));
    vi.stubGlobal("fetch", down);
    await expect(geminiEmbedder.embed(["x"], "query")).rejects.toThrow(/fetch failed/);
    expect(down).toHaveBeenCalledTimes(2);
    const quota = mockFetch({ error: "quota" }, 429);
    await expect(geminiEmbedder.embed(["x"], "query")).rejects.toThrow(/429/);
    expect(quota).toHaveBeenCalledTimes(1);
  });
});

describe("choosing an embedder", () => {
  it("answers with the model that built the index", () => {
    expect(embedderForIndex(EMBEDDING_MODELS.local.model).model).toBe(EMBEDDING_MODELS.local.model);
    expect(embedderForIndex(model).model).toBe(model);
  });

  it("builds new indexes with Gemini once a key is set", () => {
    vi.stubEnv("GEMINI_API_KEY", "");
    expect(preferredEmbedder().model).toBe(EMBEDDING_MODELS.local.model);
    vi.stubEnv("GEMINI_API_KEY", "test-key");
    expect(preferredEmbedder().model).toBe(model);
  });
});
