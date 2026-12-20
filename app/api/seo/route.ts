import { NextRequest, NextResponse } from "next/server";
import { getAllSeoData, SEO_CACHE_TAG, SeoStorageError, updateSeoEntry, type PageSEOData } from "@/lib/seoStore";
import { revalidatePath, revalidateTag } from "next/cache";

/** GET /api/seo — returns all SEO data */
export async function GET() {
  try {
    const data = await getAllSeoData({ fresh: true });
    return NextResponse.json(data);
  } catch (err) {
    console.error("[seo] read failed:", err);
    return NextResponse.json({ error: "Failed to read SEO data" }, { status: 500 });
  }
}

/** POST /api/seo — update one page's SEO entry */
export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as PageSEOData;
    if (!body.id) {
      return NextResponse.json({ error: "Missing page id" }, { status: 400 });
    }
    await updateSeoEntry(body);

    // Purge the stored edits (used by every page and the sitemap) and the page itself from the Next.js cache.
    revalidateTag(SEO_CACHE_TAG, { expire: 0 });
    revalidatePath("/sitemap.xml");
    if (body.path) {
      revalidatePath(body.path);
    }

    return NextResponse.json({ ok: true, id: body.id });
  } catch (err) {
    if (err instanceof SeoStorageError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error("[seo] save failed:", err);
    return NextResponse.json({ error: "Failed to write SEO data" }, { status: 500 });
  }
}
