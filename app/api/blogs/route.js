import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getPublishedBlogs,
  updateBlogById,
  deleteBlogById,
} from "../../../lib/blogs-store";
import {
  isAuthorizedBlogWriter,
  extractBlogPayloads,
  ingestBlogItems,
} from "../../../lib/blogs-bulk";

export async function GET() {
  const blogs = await getPublishedBlogs();
  const base = "https://iconicfaculty.com";
  return NextResponse.json(
    {
      ok: true,
      count: blogs.length,
      blogs: blogs.map((b) => ({
        id: b.id,
        title: b.title,
        slug: b.slug,
        url: `${base}/blogs/${b.slug}`,
        summary: b.summary,
        content: b.content,
        category: b.category,
        tags: b.tags || [],
        cover_image: b.cover_image,
        source_url: b.source_url,
        author: b.author || "Iconic Faculty",
        published_at: b.published_at,
        updated_at: b.updated_at,
      })),
    },
    { status: 200 }
  );
}

export async function POST(req) {
  if (!(await isAuthorizedBlogWriter(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    const items = extractBlogPayloads(body);
    if (!items || items.length === 0) {
      return NextResponse.json(
        { ok: false, error: "Expected a blog object, an array, or { blogs: [...] }." },
        { status: 400 }
      );
    }

    const summary = await ingestBlogItems(items, "api-blogs");
    revalidatePath("/blogs");
    revalidatePath("/admin");
    revalidatePath("/sitemap.xml");
    for (const r of summary.results) {
      if (r.ok && r.slug) revalidatePath(`/blogs/${r.slug}`);
    }

    if (items.length === 1 && summary.results[0]?.ok) {
      return NextResponse.json({ ok: true, blog: summary.results[0], ...summary }, { status: 201 });
    }
    return NextResponse.json({ ok: summary.failed === 0, ...summary }, { status: summary.created > 0 ? 201 : 400 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Invalid payload" },
      { status: 400 }
    );
  }
}

export async function PATCH(req) {
  if (!(await isAuthorizedBlogWriter(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await req.json();
    if (!body.id) {
      return NextResponse.json({ ok: false, error: "Blog id is required" }, { status: 400 });
    }
    const blog = await updateBlogById(body.id, {
      title: body.title,
      slug: body.slug,
      summary: body.summary,
      content: body.content ?? body.mdx,
      category: body.category,
      tags: body.tags,
      cover_image: body.cover_image,
      source_url: body.source_url,
      author: body.author,
      is_published: body.is_published,
    });
    revalidatePath("/blogs");
    revalidatePath(`/blogs/${blog.slug}`);
    revalidatePath("/admin");
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ ok: true, blog }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Update failed" },
      { status: 400 }
    );
  }
}

export async function DELETE(req) {
  if (!(await isAuthorizedBlogWriter(req))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ ok: false, error: "Blog id is required" }, { status: 400 });
    }
    await deleteBlogById(id);
    revalidatePath("/blogs");
    revalidatePath("/admin");
    revalidatePath("/sitemap.xml");
    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Delete failed" },
      { status: 400 }
    );
  }
}
