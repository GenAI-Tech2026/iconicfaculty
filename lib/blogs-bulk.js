import { timingSafeEqual } from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { getProfile, isLinkManager } from "./auth";
import { addBlog } from "./blogs-store";

function safeEqual(a, b) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function isAuthorizedBlogWriter(req) {
  const auth = req.headers.get("authorization") || "";
  const token = auth.startsWith("Bearer ") ? auth.slice(7).trim() : "";
  const secrets = [process.env.BLOG_AUTOMATION_KEY, process.env.POSTS_BULK_API_TOKEN].filter(Boolean);
  if (token && secrets.some((s) => safeEqual(token, s))) {
    return true;
  }
  const profile = await getProfile();
  return isLinkManager(profile);
}

export function extractBlogPayloads(payload) {
  let list = null;
  if (Array.isArray(payload)) {
    list = payload;
  } else if (payload && typeof payload === "object") {
    if (Array.isArray(payload.blogs)) list = payload.blogs;
    else if (Array.isArray(payload.posts)) list = payload.posts;
    else if (payload.title || payload.Title) list = [payload];
  }
  if (!list) return null;

  return list
    .filter((item) => item && typeof item === "object" && !Array.isArray(item))
    .map((item) => {
      const obj = {};
      for (const [k, v] of Object.entries(item)) {
        obj[k.toLowerCase()] = v;
      }
      return obj;
    });
}

async function logBlogRun({ jobName, externalId, blogId, status, message }) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return;
  try {
    const sb = createClient(url, key, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    await sb.from("iconic_blog_runs").insert({
      job_name: jobName || "bulk-api",
      external_id: externalId || null,
      blog_id: blogId || null,
      status,
      message: message || null,
    });
  } catch {
    // non-fatal logging error
  }
}

export async function ingestBlogItems(items, jobName = "bulk-api") {
  const results = [];
  let created = 0;
  let failed = 0;

  for (const item of items) {
    const title = String(item.title ?? "").trim();
    const content = String(item.content ?? item.mdx ?? "").trim();
    const summary = String(item.summary ?? item.excerpt ?? "").trim();
    const category = String(item.category ?? "EAMCET Prep").trim();
    const slug = String(item.slug ?? "").trim();
    const cover_image = String(item.cover_image ?? "").trim();
    const source_url = String(item.source_url ?? "").trim();
    const external_id = String(item.external_id ?? "").trim();
    const author = String(item.author ?? "Iconic Faculty").trim();

    let is_published = true;
    if (typeof item.is_published === "boolean") {
      is_published = item.is_published;
    } else if (typeof item.status === "string") {
      is_published = item.status.toLowerCase() !== "draft";
    }

    try {
      const blog = await addBlog({
        title,
        slug,
        summary,
        content,
        category,
        tags: item.tags,
        cover_image,
        source_url,
        external_id,
        author,
        is_published,
      });
      created += 1;
      await logBlogRun({
        jobName,
        externalId: external_id || blog.slug,
        blogId: blog.id,
        status: "published",
        message: blog.title,
      });
      results.push({ ok: true, id: blog.id, slug: blog.slug, title: blog.title });
    } catch (err) {
      failed += 1;
      const msg = err instanceof Error ? err.message : "Failed to save blog";
      await logBlogRun({
        jobName,
        externalId: external_id || slug || title,
        blogId: null,
        status: "failed",
        message: msg,
      });
      results.push({ ok: false, title: title || "(untitled)", error: msg });
    }
  }

  return { created, failed, results };
}
