# Website chatbot

Answers visitor questions using only this website's content (RAG). Everything runs on free tiers.

```
build time:  crawl site -> extract text -> chunk -> embeddings -> data/chat-index.json
request:     question -> small talk? instant reply
                      -> detect concepts (cost = price = fees ..., lawyer = law firms ...)
                      -> embed question + expanded question -> best match per chunk
                      -> boost pages for the concept (e.g. /pricing) -> top-6 chunks
                      -> Groq (fallback: Gemini) -> streamed answer + source links
```

## Setup

1. Add free keys to `.env` (see `.env.example`): `GROQ_API_KEY` for answers, `GEMINI_API_KEY` for search and as the backup.
2. Build the index against a running copy of the site:
   ```bash
   npm run build && npm start        # terminal 1
   npm run chat:index                # terminal 2 (defaults to http://localhost:3000)
   ```
3. Restart the server so it loads the new `data/chat-index.json`.

### Embeddings

`npm run chat:index` uses Gemini (`gemini-embedding-2`, free tier) when `GEMINI_API_KEY` is set, otherwise a local model. The index records which one built it, and questions are always embedded with that same model.

After switching, run `npm run chat:eval` and copy its suggested `minScore` into `EMBEDDING_MODELS` in `config.ts`.

The local model (~34 MB) downloads to `.cache/transformers/` on first use. It can't run on Vercel: the disk is read-only and its files are left out of the deployment (`next.config.ts`).

## Deploying to Vercel

1. Build the index with Gemini and commit `data/chat-index.json`.
2. Add the variables from `.env.example` in the project settings, including `GEMINI_API_KEY`.
3. Connect an Upstash Redis database (free plan) to the project. Rate limits and SEO manager edits are stored there.

## When to re-run

| Change | Run |
|---|---|
| Site content changed (pages, `lib/pricing.ts`, `lib/industry-content.ts`) | `npm run chat:index`, then restart |
| Visitors use a word the bot doesn't connect to the right page | Add it to a concept in `query.ts`, add an eval case, `npm run chat:eval` |
| Suggested questions edited (`suggested-questions.ts`) | `npm run chat:index` (regenerates the cached answers) |
| Chunking, `minScore`, `TOP_K` or embedding model changed | `npm run chat:index` then `npm run chat:eval` |
| Any code change | `npm test` |

If the free Groq tier rate-limits the index build (8k tokens/min), it waits and retries.

`npm run chat:eval` checks that the questions in `evals/chat-questions.json` retrieve the right pages and that off-topic ones stay below `minScore`. Add a case whenever the bot answers something badly.

## Files

| File | Role |
|---|---|
| `config.ts` | All tuning knobs and model names |
| `extract.ts`, `chunker.ts` | HTML -> sections -> chunks |
| `structured-content.ts` | Content the HTML hides (all pricing tabs) built from `lib/pricing.ts` |
| `query.ts` | Concepts: synonyms -> expanded search query + page boosts + topic hint for the LLM |
| `smalltalk.ts` | Instant replies to greetings, thanks, "who are you?" |
| `embedder.ts`, `embedders/` | `Embedder` interface, Gemini and local transformers.js implementations |
| `retriever.ts` | Loads the index, cosine top-k |
| `answer.ts` | Decides: cached / small talk / "not found" / ask LLM; `retrieveRelevant` is shared with the eval |
| `prompt.ts` | System rules and context formatting |
| `llm/` | `LLMProvider` interface, Groq, Gemini, fallback chain |
| `protocol.ts` | NDJSON events between `/api/chat` and the widget (client-safe) |
| `app/api/chat/route.ts` | Validation, rate limit, streaming |
| `components/chat/` | Widget (lazy-loaded on first open) |

## Logs

- `[chat] unanswered (top score …): <question>`: questions the site has no content for. Use these to decide what to write next.
- `[chat] groq failed, trying next provider`: free-tier limit hit or bad key.

## Scaling later

- More than ~10k chunks: move vectors to Supabase pgvector or Upstash Vector (implement `Retriever`).
- Need more quota or privacy: add a paid provider in `llm/` and put it first in `defaultLLMChain`.
