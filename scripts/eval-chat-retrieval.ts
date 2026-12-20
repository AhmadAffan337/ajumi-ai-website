/**
 * Retrieval quality check. For each question in evals/chat-questions.json:
 *  - `expect: ["/path", ...]`  -> one of the top-k chunks must come from one of these pages
 *  - `expect: []`              -> off-topic: the best score must stay below the model's minScore
 *
 *   npm run chat:eval
 *
 * Run it after changing chunking, minScore, the embedding model, or site content.
 * It ends with the minScore that passes the most questions for the current index.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { retrieveRelevant } from "@/lib/chatbot/answer";
import { TOP_K } from "@/lib/chatbot/config";
import { embedderForIndex } from "@/lib/chatbot/embedder";
import { createRetriever, INDEX_PATH } from "@/lib/chatbot/retriever";
import { chatIndexSchema } from "@/lib/chatbot/types";
import { patientEmbedder } from "./rate-limit-retry";

type EvalCase = { question: string; expect: string[] };

const PASS_RATE = 0.8;

try {
  process.loadEnvFile(".env");
} catch {
  // no .env file: fine, the key may come from the environment
}

async function main() {
  const index = chatIndexSchema.parse(JSON.parse(await readFile(INDEX_PATH, "utf8")));
  const cases = JSON.parse(
    await readFile(path.join(process.cwd(), "evals", "chat-questions.json"), "utf8")
  ) as EvalCase[];
  const embedder = patientEmbedder(embedderForIndex(index.model));
  const { minScore } = embedder;
  const retriever = createRetriever(index, embedder);

  // Same retrieval path as the live chatbot (query expansion + concept re-ranking).
  async function check(c: EvalCase, threshold: number) {
    const { relevant, topScore } = await retrieveRelevant([{ role: "user", content: c.question }], retriever, threshold);
    const ok =
      c.expect.length === 0
        ? relevant.length === 0
        : relevant.some((r) => c.expect.some((e) => r.url === e || r.url.startsWith(e + "/")));
    return { ok, relevant, topScore };
  }

  let passed = 0;
  for (const c of cases) {
    const { ok, relevant, topScore } = await check(c, minScore);
    if (ok) passed++;
    const got = [...new Set(relevant.map((r) => `${r.url} ${r.score.toFixed(2)}`))].slice(0, 3).join(", ") || "nothing above minScore";
    console.log(`${ok ? "PASS" : "FAIL"}  top=${topScore.toFixed(2)}  ${c.question}`);
    if (!ok) console.log(`      expected ${c.expect.length ? c.expect.join(" | ") : "no match"}; got ${got}`);
  }

  const rate = passed / cases.length;
  console.log(`\n${passed}/${cases.length} passed (${(rate * 100).toFixed(0)}%), ${index.model}, minScore=${minScore}, TOP_K=${TOP_K}`);

  // Try every threshold; of the ones that pass the most questions, the middle one leaves room on both sides.
  const results: { threshold: number; passed: number }[] = [];
  for (let t = 20; t <= 95; t++) {
    const oks = await Promise.all(cases.map((c) => check(c, t / 100)));
    results.push({ threshold: t / 100, passed: oks.filter((r) => r.ok).length });
  }
  const best = Math.max(...results.map((r) => r.passed));
  const winners = results.filter((r) => r.passed === best);
  console.log(`Suggested minScore: ${winners[Math.floor((winners.length - 1) / 2)].threshold} (${best}/${cases.length} would pass)`);
  if (rate < PASS_RATE) process.exit(1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
