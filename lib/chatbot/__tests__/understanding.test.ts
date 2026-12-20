import { describe, expect, it, vi } from "vitest";
import { planAnswer, rerank } from "../answer";
import { CONCEPT_BOOST } from "../config";
import { isFollowUp, retrievalQuery } from "../prompt";
import { toPlainText } from "../protocol";
import { detectConcepts, expandQuery } from "../query";
import type { Retriever } from "../retriever";
import { smallTalkReply } from "../smalltalk";
import { pricingSections } from "../structured-content";
import type { RetrievedChunk } from "../types";

const ids = (text: string) => detectConcepts(text).map((c) => c.id);

describe("detectConcepts", () => {
  it.each([
    "How much does it cost?",
    "What are your fees?",
    "What do you charge for a chatbot?",
    "What are your rates?",
    "I have a small budget",
    "Is it expensive?",
    "Can I get a quote?",
    "What would a website set me back?",
    "Do you offer packages?",
    "What's the monthly investment?",
  ])("treats %j as a pricing question", (q) => {
    expect(ids(q)).toContain("pricing");
  });

  it("recognises industries by everyday names", () => {
    expect(ids("I'm an attorney")).toContain("law-firms");
    expect(ids("We run a dental office")).toContain("clinics");
    expect(ids("I'm a realtor")).toContain("real-estate");
    expect(ids("I'm a plumber")).toContain("contractors");
    expect(ids("We run a small cafe")).toContain("restaurants");
  });

  it("recognises services by everyday names", () => {
    expect(ids("Can you get us ranking on Google?")).toContain("seo");
    expect(ids("Can an AI answer our phone calls?")).toContain("calling");
    expect(ids("Do you run PPC?")).toContain("ads");
  });

  it("matches whole words only", () => {
    expect(ids("Tell me about the barber industry")).not.toContain("restaurants"); // "bar" inside "barber"
    expect(ids("What is topical authority?")).toEqual([]);
  });
});

describe("expandQuery", () => {
  it("adds the site's vocabulary to recognised questions", () => {
    const expanded = expandQuery("What do you charge?");
    expect(expanded).toContain("What do you charge?");
    expect(expanded).toMatch(/pricing/);
  });

  it("returns null when nothing is recognised", () => {
    expect(expandQuery("What is topical authority?")).toBeNull();
  });
});

describe("rerank", () => {
  const chunk = (url: string, score: number): RetrievedChunk => ({ id: url, url, title: url, section: url, text: url, score });

  it("prefers the page answering the intent (pricing) over the topic page, without changing scores", () => {
    const chunks = [chunk("/services/new-york-ai-chatbot-services", 0.71), chunk("/pricing", 0.7)];
    const ranked = rerank(chunks, detectConcepts("What do you charge for a chatbot?"), 2);
    expect(ranked[0].url).toBe("/pricing");
    expect(ranked[0].score).toBe(0.7);
  });

  it("does not let the boost overturn a large gap", () => {
    const chunks = [chunk("/blog", 0.8), chunk("/pricing", 0.8 - CONCEPT_BOOST - 0.01)];
    expect(rerank(chunks, detectConcepts("how much"), 2)[0].url).toBe("/blog");
  });
});

describe("smallTalkReply", () => {
  it.each(["hi", "Hello!", "hey there", "good morning", "thanks!", "Thank you so much", "bye", "who are you?", "are you a bot?", "what can you do?"])(
    "answers %j instantly",
    (msg) => {
      expect(smallTalkReply(msg)).toBeTruthy();
    }
  );

  it("leaves real questions alone", () => {
    expect(smallTalkReply("hi, how much is SEO?")).toBeNull();
    expect(smallTalkReply("thanks, and do you work with lawyers?")).toBeNull();
    expect(smallTalkReply("Who are your clients?")).toBeNull();
  });
});

describe("planAnswer with query understanding", () => {
  it("answers small talk without retrieving", async () => {
    const retriever: Retriever = { retrieve: vi.fn(async () => []) };
    const plan = await planAnswer([{ role: "user", content: "Hello" }], { retriever, minScore: 0.5 });
    expect(plan.kind).toBe("cached");
    expect(retriever.retrieve).not.toHaveBeenCalled();
  });

  it("searches with the original and the expanded question, and tells the LLM the topic", async () => {
    const retrieve = vi.fn(async () => [
      { id: "a", url: "/pricing", title: "Pricing", section: "SEO pricing", text: "Basic SEO $1,000/month", score: 0.7 },
    ]);
    const plan = await planAnswer([{ role: "user", content: "What are your SEO fees?" }], {
      retriever: { retrieve },
      minScore: 0.5,
    });
    const queries = (retrieve.mock.calls[0] as unknown[])[0];
    expect(queries).toHaveLength(2);
    expect((queries as string[])[1]).toMatch(/pricing/);
    if (plan.kind !== "llm") throw new Error("expected llm plan");
    expect(plan.messages[0].content).toContain("pricing / cost");
  });
});

describe("follow-ups", () => {
  it.each(["How much?", "and for law firms?", "Is that billed monthly or one time?", "what about restaurants then"])(
    "treats %j as a follow-up",
    (q) => expect(isFollowUp(q)).toBe(true)
  );

  it("keeps standalone questions standalone", () => {
    expect(isFollowUp("Do you build websites for real estate agents in New York?")).toBe(false);
  });

  it("carries the topic into a pronoun follow-up", () => {
    const query = retrievalQuery([
      { role: "user", content: "Do you offer an AI receptionist?" },
      { role: "assistant", content: "Yes." },
      { role: "user", content: "Is that billed monthly or one time?" },
    ]);
    expect(query).toContain("AI receptionist");
    expect(detectConcepts(query).map((c) => c.id)).toEqual(expect.arrayContaining(["pricing", "calling"]));
  });
});

describe("toPlainText", () => {
  it("removes markdown the widget can't render", () => {
    expect(toPlainText("## Plans\n**Starter** – $2,497\n* one\n[Pricing](/pricing)")).toBe(
      "Plans\nStarter – $2,497\n- one\nPricing"
    );
  });

  it("keeps dashes, prices and unfinished markers while streaming", () => {
    expect(toPlainText("- Basic SEO $1,000/month")).toBe("- Basic SEO $1,000/month");
    expect(toPlainText("Our **Gro")).toBe("Our **Gro");
  });
});

describe("pricingSections", () => {
  it("covers every pricing category, not just the tab visible in the HTML", () => {
    const text = pricingSections()
      .map((s) => `${s.heading}\n${s.text}`)
      .join("\n");
    for (const expected of ["$2,497", "Starter Website", "Basic SEO", "Social Media Management", "AI Chatbot", "Landing Page Design"]) {
      expect(text).toContain(expected);
    }
  });
});
