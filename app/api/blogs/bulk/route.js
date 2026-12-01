import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  isAuthorizedBlogWriter,
  extractBlogPayloads,
  ingestBlogItems,
} from "../../../../lib/blogs-bulk";

export function GET() {
  return NextResponse.json({
    endpoint: "POST /api/blogs/bulk",
    auth: "Sign in as Admin, or send Authorization: Bearer <BLOG_AUTOMATION_KEY> (or POSTS_BULK_API_TOKEN)",
    body: "application/json ([...], { blogs: [...] }, or { posts: [...] }), or multipart/form-data with a .json file",
    fields: {
      title: "required — article title",
      content: "required (alias: mdx) — Markdown body (## headings, - bullets, > callouts, tables)",
      summary: "optional (alias: excerpt) — 1-2 line summary",
      category: "optional — EAMCET Prep | Counselling & Cutoffs | College Reviews | IPE & Boards | JEE & B.Tech",
      tags: "optional — array of strings or comma-separated string",
      status: "optional — published | draft (default published; or boolean is_published)",
      slug: "optional — auto-generated from title if omitted",
      cover_image: "optional — 16:9 image URL",
      source_url: "optional — YouTube video or notice URL",
      external_id: "optional — unique key for bot deduplication",
    },
  });
}

export async function POST(req) {
  if (!(await isAuthorizedBlogWriter(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    let rawPayload = null;
    const ctype = req.headers.get("content-type") || "";
    if (ctype.includes("multipart/form-data")) {
      const fd = await req.formData();
      const file = fd.get("file");
      if (!file || typeof file.text !== "function") {
        return NextResponse.json({ ok: false, error: "Expected a .json file in 'file' field." }, { status: 400 });
      }
      rawPayload = JSON.parse(await file.text());
    } else {
      rawPayload = await req.json();
    }

    const items = extractBlogPayloads(rawPayload);
    if (!items || items.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Expected an array of blogs or { blogs: [...] } / { posts: [...] }." },
        { status: 400 }
      );
    }

    const summary = await ingestBlogItems(items, "blogs-bulk");
    revalidatePath("/blogs");
    revalidatePath("/admin");
    revalidatePath("/sitemap.xml");
    for (const r of summary.results) {
      if (r.ok && r.slug) revalidatePath(`/blogs/${r.slug}`);
    }

    return NextResponse.json(
      { ok: summary.failed === 0, ...summary },
      { status: summary.created > 0 ? 201 : 400 }
    );
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Invalid bulk payload" },
      { status: 400 }
    );
  }
}
