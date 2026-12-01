import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";
import { makeSlug } from "./platform";

const BLOGS_TABLE = "iconic_blogs";
const DATA_FILE = path.join(process.cwd(), "data", "blogs-store.json");
const TRASH_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;

export const BLOG_CATEGORIES = [
  "EAMCET Prep",
  "Counselling & Cutoffs",
  "College Reviews",
  "IPE & Boards",
  "JEE & B.Tech",
];

function getSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

const SEED_BLOGS = [
  {
    id: "if-blog-1",
    title: "TS & AP EAMCET 2026: 40-60-60 Exam Hall Time Strategy",
    slug: "ts-ap-eamcet-40-60-60-exam-hall-strategy",
    summary:
      "How to split 180 minutes across Chemistry, Physics, and Maths to maximize marks with zero negative marking.",
    content: `## Why Time Order Matters in EAMCET
Because TS EAMCET and AP EAPCET carry zero negative marking across all 160 questions, your score depends heavily on attempting easy and moderate questions before getting stuck in lengthy calculations.

## The 40-60-60 Minute Split
- First 35–40 minutes: Chemistry (40 questions) — lock fast theory and direct formula marks early to build confidence.
- Next 55–60 minutes: Physics (40 questions) — solve direct-formula and 1st-year high-weightage problems first.
- Final 80–85 minutes: Mathematics (80 questions) — prioritize Matrices, Vectors, 3D, Calculus, and Coordinate Geometry before heavy algebra.

## Final 10 Minutes Rule
- Never leave any bubble/option unanswered because there is zero negative marking.
- Eliminate 2 impossible options using units, dimensions, or boundary-value substitution before marking.`,
    category: "EAMCET Prep",
    tags: ["TS EAMCET", "AP EAPCET", "Time Management"],
    cover_image: "/images/exam-toolkit.jpg",
    source_url: "https://www.youtube.com/watch?v=1p1xUWuVijU",
    author: "Iconic Faculty",
    is_published: true,
    deleted_at: null,
    published_at: "2026-05-01T09:00:00.000Z",
    created_at: "2026-05-01T09:00:00.000Z",
    updated_at: "2026-05-01T09:00:00.000Z",
  },
  {
    id: "if-blog-2",
    title: "TG & AP EAPCET Counselling: Essential Documents & 3-Layer Web Options",
    slug: "tg-ap-eapcet-counselling-documents-web-options",
    summary:
      "Complete checklist of HLC verification certificates and how to arrange Dream, Target, and Safe colleges during web options.",
    content: `## Documents Required for HLC Verification
Carry original certificates along with 2 sets of Xerox copies to your Help Line Center:
- EAMCET Rank Card, Hall Ticket, and Aadhaar Card
- SSC Marks Memo and Intermediate Full Memo (1st + 2nd Year combined)
- Study / Bonafide Certificates from Class 6 to Intermediate + Original TC
- Latest 2026 Income, Caste, or EWS Certificate (wherever applicable)

## Arranging 3-Layer Web Options
- Layer 1 (Dream): Top 5–8 choices slightly above your expected cutoff.
- Layer 2 (Target): Realistic colleges matching your normalized rank band.
- Layer 3 (Safe): 5–10 guaranteed backup branches so you never lose a seat in Phase 1.`,
    category: "Counselling & Cutoffs",
    tags: ["Counselling", "Web Options", "Documents"],
    cover_image: "/images/about-mentorship.jpg",
    source_url: "https://www.youtube.com/watch?v=3lvKc1FbJMg",
    author: "Iconic Faculty",
    is_published: true,
    deleted_at: null,
    published_at: "2026-05-05T09:00:00.000Z",
    created_at: "2026-05-05T09:00:00.000Z",
    updated_at: "2026-05-05T09:00:00.000Z",
  },
];

async function writeStore(blogs) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify({ blogs }, null, 2), "utf8");
}

async function readStore() {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed.blogs) ? parsed.blogs : SEED_BLOGS;
  } catch {
    await writeStore(SEED_BLOGS);
    return [...SEED_BLOGS];
  }
}

export async function purgeExpiredBlogTrash() {
  const cutoffIso = new Date(Date.now() - TRASH_RETENTION_MS).toISOString();
  const sb = getSupabaseAdmin();
  if (sb) {
    const { error } = await sb
      .from(BLOGS_TABLE)
      .delete()
      .not("deleted_at", "is", null)
      .lt("deleted_at", cutoffIso);
    if (error && error.code !== "42P01") {
      // ignore missing table until migration is run
    }
    return;
  }
  const blogs = await readStore();
  const cutoffMs = Date.now() - TRASH_RETENTION_MS;
  const kept = blogs.filter(
    (b) => !b.deleted_at || new Date(b.deleted_at).getTime() >= cutoffMs
  );
  if (kept.length !== blogs.length) {
    await writeStore(kept);
  }
}

export async function getPublishedBlogs() {
  const sb = getSupabaseAdmin();
  if (sb) {
    const { data, error } = await sb
      .from(BLOGS_TABLE)
      .select("*")
      .eq("is_published", true)
      .is("deleted_at", null)
      .order("published_at", { ascending: false });
    if (!error) return data || [];
    if (error.code !== "42P01") {
      console.error("[blogs-store] getPublishedBlogs error:", error.message);
    }
  }
  const blogs = await readStore();
  return blogs
    .filter((b) => b.is_published && !b.deleted_at)
    .sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
}

export async function getBlogBySlug(slug) {
  const cleanSlug = String(slug || "").trim().toLowerCase();
  if (!cleanSlug) return null;
  const sb = getSupabaseAdmin();
  if (sb) {
    const { data, error } = await sb
      .from(BLOGS_TABLE)
      .select("*")
      .eq("slug", cleanSlug)
      .eq("is_published", true)
      .is("deleted_at", null)
      .maybeSingle();
    if (!error && data) return data;
    if (error && error.code !== "42P01") {
      console.error("[blogs-store] getBlogBySlug error:", error.message);
    }
  }
  const blogs = await readStore();
  return (
    blogs.find((b) => b.slug === cleanSlug && b.is_published && !b.deleted_at) ||
    null
  );
}

export async function getAllBlogs() {
  await purgeExpiredBlogTrash();
  const sb = getSupabaseAdmin();
  if (sb) {
    const { data, error } = await sb
      .from(BLOGS_TABLE)
      .select("*")
      .is("deleted_at", null)
      .order("published_at", { ascending: false });
    if (!error) return data || [];
    if (error.code !== "42P01") {
      console.error("[blogs-store] getAllBlogs error:", error.message);
    }
  }
  const blogs = await readStore();
  return blogs
    .filter((b) => !b.deleted_at)
    .sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
}

export async function getTrashedBlogs() {
  await purgeExpiredBlogTrash();
  const sb = getSupabaseAdmin();
  if (sb) {
    const { data, error } = await sb
      .from(BLOGS_TABLE)
      .select("*")
      .not("deleted_at", "is", null)
      .order("deleted_at", { ascending: false });
    if (!error) return data || [];
    if (error.code !== "42P01") {
      console.error("[blogs-store] getTrashedBlogs error:", error.message);
    }
  }
  const blogs = await readStore();
  return blogs
    .filter((b) => Boolean(b.deleted_at))
    .sort((a, b) => new Date(b.deleted_at) - new Date(a.deleted_at));
}

function normalizeTags(raw) {
  if (Array.isArray(raw)) {
    return raw.map((t) => String(t).trim()).filter(Boolean).slice(0, 10);
  }
  return String(raw || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 10);
}

export async function addBlog({
  title,
  slug,
  summary,
  content,
  category,
  tags,
  cover_image,
  source_url,
  external_id,
  author,
  is_published = true,
}) {
  const cleanTitle = String(title || "").trim();
  const cleanContent = String(content || "").trim();
  if (!cleanTitle || !cleanContent) {
    throw new Error("Blog title and content are required.");
  }

  let finalSlug = makeSlug(slug || cleanTitle);
  if (!finalSlug) finalSlug = `post-${Date.now()}`;

  const cleanCat = BLOG_CATEGORIES.includes(category)
    ? category
    : "EAMCET Prep";
  const nowIso = new Date().toISOString();

  const row = {
    title: cleanTitle,
    slug: finalSlug,
    summary: String(summary || "").trim() || null,
    content: cleanContent,
    category: cleanCat,
    tags: normalizeTags(tags),
    cover_image: String(cover_image || "").trim() || null,
    source_url: String(source_url || "").trim() || null,
    external_id: String(external_id || "").trim() || null,
    author: String(author || "").trim() || "Iconic Faculty",
    is_published: Boolean(is_published),
    deleted_at: null,
    published_at: nowIso,
    created_at: nowIso,
    updated_at: nowIso,
  };

  const sb = getSupabaseAdmin();
  if (sb) {
    if (row.external_id) {
      const { data: dup } = await sb
        .from(BLOGS_TABLE)
        .select("*")
        .eq("external_id", row.external_id)
        .maybeSingle();
      if (dup) return dup;
    }
    const { data: existing } = await sb
      .from(BLOGS_TABLE)
      .select("id")
      .eq("slug", finalSlug)
      .maybeSingle();
    if (existing) {
      row.slug = `${finalSlug}-${Date.now().toString(36).slice(-4)}`;
    }
    const { data, error } = await sb
      .from(BLOGS_TABLE)
      .insert(row)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  const blogs = await readStore();
  if (blogs.some((b) => b.slug === finalSlug)) {
    row.slug = `${finalSlug}-${Date.now().toString(36).slice(-4)}`;
  }
  const newBlog = { id: crypto.randomUUID(), ...row };
  blogs.unshift(newBlog);
  await writeStore(blogs);
  return newBlog;
}

export async function updateBlogById(
  id,
  {
    title,
    slug,
    summary,
    content,
    category,
    tags,
    cover_image,
    source_url,
    author,
    is_published,
  }
) {
  const cleanTitle = String(title || "").trim();
  const cleanContent = String(content || "").trim();
  if (!cleanTitle || !cleanContent) {
    throw new Error("Blog title and content are required.");
  }

  const cleanSlug = makeSlug(slug || cleanTitle) || `post-${Date.now()}`;
  const cleanCat = BLOG_CATEGORIES.includes(category)
    ? category
    : "EAMCET Prep";
  const nowIso = new Date().toISOString();

  const patch = {
    title: cleanTitle,
    slug: cleanSlug,
    summary: String(summary || "").trim() || null,
    content: cleanContent,
    category: cleanCat,
    tags: normalizeTags(tags),
    cover_image: String(cover_image || "").trim() || null,
    source_url: String(source_url || "").trim() || null,
    external_id: String(external_id || "").trim() || null,
    author: String(author || "").trim() || "Iconic Faculty",
    updated_at: nowIso,
  };
  if (typeof is_published === "boolean") {
    patch.is_published = is_published;
  }

  const sb = getSupabaseAdmin();
  if (sb) {
    const { data: conflict } = await sb
      .from(BLOGS_TABLE)
      .select("id")
      .eq("slug", cleanSlug)
      .neq("id", id)
      .maybeSingle();
    if (conflict) {
      throw new Error(`Slug "/blogs/${cleanSlug}" is already in use.`);
    }
    const { data, error } = await sb
      .from(BLOGS_TABLE)
      .update(patch)
      .eq("id", id)
      .select("*")
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  const blogs = await readStore();
  if (blogs.some((b) => b.slug === cleanSlug && b.id !== id)) {
    throw new Error(`Slug "/blogs/${cleanSlug}" is already in use.`);
  }
  const idx = blogs.findIndex((b) => b.id === id);
  if (idx === -1) throw new Error("Blog post not found.");
  blogs[idx] = { ...blogs[idx], ...patch };
  await writeStore(blogs);
  return blogs[idx];
}

export async function toggleBlogById(id) {
  const sb = getSupabaseAdmin();
  if (sb) {
    const { data: cur } = await sb
      .from(BLOGS_TABLE)
      .select("is_published")
      .eq("id", id)
      .single();
    if (!cur) return;
    const { error } = await sb
      .from(BLOGS_TABLE)
      .update({ is_published: !cur.is_published, updated_at: new Date().toISOString() })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const blogs = await readStore();
  const idx = blogs.findIndex((b) => b.id === id);
  if (idx !== -1) {
    blogs[idx].is_published = !blogs[idx].is_published;
    blogs[idx].updated_at = new Date().toISOString();
    await writeStore(blogs);
  }
}

export async function deleteBlogById(id) {
  const nowIso = new Date().toISOString();
  const sb = getSupabaseAdmin();
  if (sb) {
    const { error } = await sb
      .from(BLOGS_TABLE)
      .update({ is_published: false, deleted_at: nowIso, updated_at: nowIso })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const blogs = await readStore();
  const idx = blogs.findIndex((b) => b.id === id);
  if (idx !== -1) {
    blogs[idx].is_published = false;
    blogs[idx].deleted_at = nowIso;
    blogs[idx].updated_at = nowIso;
    await writeStore(blogs);
  }
}

export async function restoreBlogById(id) {
  const nowIso = new Date().toISOString();
  const sb = getSupabaseAdmin();
  if (sb) {
    const { error } = await sb
      .from(BLOGS_TABLE)
      .update({ deleted_at: null, updated_at: nowIso })
      .eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const blogs = await readStore();
  const idx = blogs.findIndex((b) => b.id === id);
  if (idx !== -1) {
    blogs[idx].deleted_at = null;
    blogs[idx].updated_at = nowIso;
    await writeStore(blogs);
  }
}

export async function permanentDeleteBlogById(id) {
  const sb = getSupabaseAdmin();
  if (sb) {
    const { error } = await sb.from(BLOGS_TABLE).delete().eq("id", id);
    if (error) throw new Error(error.message);
    return;
  }
  const blogs = await readStore();
  await writeStore(blogs.filter((b) => b.id !== id));
}
