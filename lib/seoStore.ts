import fs from "fs";
import path from "path";
import { unstable_cache } from "next/cache";
import defaultSeo from "@/data/seo.defaults.json";
import { getRedis } from "./redis";

/**
 * Where SEO settings live:
 *  - data/seo.defaults.json: the starting values, committed and shipped with the site.
 *  - Redis, when configured: edits made in the SEO manager, one hash field per page, on top of the defaults.
 *  - data/seo.json, without Redis: the whole list in a local file (git-ignored). Not possible on Vercel.
 */
const DATA_PATH = path.join(process.cwd(), "data", "seo.json");
const REDIS_KEY = "seo:pages";

/** Cache tag of the stored edits. Expire it after a save so every page picks up the change. */
export const SEO_CACHE_TAG = "seo";

export type PageSEOData = {
  id: string;
  path: string;
  label: string;
  category: string;
  title: string;
  description: string;
  keywords: string;
  canonical: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: string;
  ogSiteName: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  twitterSite: string;
  schemaType: string;
  schemaJson: string;
  robots: string;
  sitemapPriority: string;
  sitemapFreq: string;
};

/** Saving was refused because this deployment has nowhere to store edits. */
export class SeoStorageError extends Error {}

async function readEdits(): Promise<Record<string, PageSEOData>> {
  return (await getRedis()!.hgetall<Record<string, PageSEOData>>(REDIS_KEY)) ?? {};
}

/** Cached until the next save, so pages stay static and visitors never wait for Redis. */
const readCachedEdits = unstable_cache(readEdits, ["seo-edits"], { tags: [SEO_CACHE_TAG] });

function readLocalFile(): PageSEOData[] | null {
  try {
    return JSON.parse(fs.readFileSync(DATA_PATH, "utf-8")) as PageSEOData[];
  } catch {
    return null; // not created yet
  }
}

/**
 * All pages. `fresh` skips the cache (for the SEO manager). A Redis failure throws on purpose:
 * Next.js then keeps serving the last good version of a page instead of one without its edits.
 */
export async function getAllSeoData({ fresh = false } = {}): Promise<PageSEOData[]> {
  if (!getRedis()) return readLocalFile() ?? defaultSeo;

  const edits = await (fresh ? readEdits() : readCachedEdits());
  const known = new Set(defaultSeo.map((p) => p.id));
  return [...defaultSeo.map((p) => edits[p.id] ?? p), ...Object.values(edits).filter((p) => !known.has(p.id))];
}

export async function getSeoById(id: string): Promise<PageSEOData | undefined> {
  return (await getAllSeoData()).find((p) => p.id === id);
}

export async function getSeoByPath(pagePath: string): Promise<PageSEOData | undefined> {
  return (await getAllSeoData()).find((p) => p.path === pagePath);
}

export async function updateSeoEntry(updated: PageSEOData): Promise<void> {
  const redis = getRedis();
  if (redis) {
    await redis.hset(REDIS_KEY, { [updated.id]: updated });
    return;
  }
  if (process.env.VERCEL) {
    throw new SeoStorageError("SEO edits can't be saved yet: connect an Upstash Redis database to this project.");
  }

  const all = [...(await getAllSeoData())];
  const idx = all.findIndex((p) => p.id === updated.id);
  if (idx >= 0) {
    all[idx] = updated;
  } else {
    all.push(updated);
  }
  fs.mkdirSync(path.dirname(DATA_PATH), { recursive: true });
  fs.writeFileSync(DATA_PATH, JSON.stringify(all, null, 2), "utf-8");
}

/** Build a Next.js Metadata object from a PageSEOData entry */
export function buildMetadata(seo: PageSEOData) {
  const rawType = (seo.ogType || "website").toLowerCase();
  const validOgType = (rawType === "article" ? "article" : "website") as "website" | "article";

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://ajumiai.com"),
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    robots: seo.robots,
    alternates: { canonical: seo.canonical },
    openGraph: {
      title: seo.ogTitle || seo.title,
      description: seo.ogDescription || seo.description,
      url: seo.canonical,
      siteName: seo.ogSiteName || "Ajumi AI",
      type: validOgType,
      images: seo.ogImage ? [{ url: seo.ogImage, width: 1200, height: 630 }] : [],
    },
    twitter: {
      card: (seo.twitterCard || "summary_large_image") as "summary" | "summary_large_image" | "app" | "player",
      title: seo.twitterTitle || seo.title,
      description: seo.twitterDescription || seo.description,
      images: seo.twitterImage ? [seo.twitterImage] : [],
      site: seo.twitterSite || "@ajumiai",
    },
  };
}

/** Get validated JSON-LD Schema object for rendering in page script tag */
export function getJsonLdSchema(seo: PageSEOData): object | null {
  if (!seo.schemaJson) return null;
  try {
    return JSON.parse(seo.schemaJson);
  } catch {
    return null;
  }
}
