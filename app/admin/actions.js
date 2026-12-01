"use server";

import { revalidatePath } from "next/cache";
import { getProfile, isLinkManager } from "../../lib/auth";
import { uploadPdf, deletePdfFromStorage } from "../../lib/pdf-storage";
import {
  addLink,
  updateLinkById,
  toggleLinkById,
  deleteLinkById,
  restoreLinkById,
  permanentDeleteLinkById,
  moveLinkById,
} from "../../lib/links-store";
import {
  addBlog,
  updateBlogById,
  toggleBlogById,
  deleteBlogById,
  restoreBlogById,
  permanentDeleteBlogById,
} from "../../lib/blogs-store";

async function assertLinkManager() {
  const profile = await getProfile();
  if (!isLinkManager(profile)) {
    throw new Error("Forbidden");
  }
}

function assertSafeUrl(rawUrl) {
  const u = String(rawUrl || "").trim();
  if (!u) throw new Error("URL is required.");
  if (u.startsWith("/api/pdfs/") || u.startsWith("/pdfs/")) return u;
  try {
    const parsed = new URL(u);
    if (!["http:", "https:", "mailto:", "tel:"].includes(parsed.protocol)) {
      throw new Error("Only http, https, mailto, or tel URLs are allowed.");
    }
    return u;
  } catch {
    throw new Error("Please enter a valid URL (starting with https://).");
  }
}

export async function createLink(formData) {
  await assertLinkManager();
  let title = String(formData.get("title") ?? "").trim();
  let url = String(formData.get("url") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const pdfFile = formData.get("pdfFile");

  if (pdfFile && typeof pdfFile === "object" && pdfFile.size > 0) {
    const uploadedUrl = await uploadPdf(pdfFile);
    if (uploadedUrl) {
      url = uploadedUrl;
      if (!title) {
        title = String(pdfFile.name || "PDF Document")
          .replace(/\.pdf$/i, "")
          .replace(/[-_]+/g, " ")
          .trim();
      }
    }
  } else {
    url = assertSafeUrl(url);
  }

  if (!title || !url) throw new Error("Title and URL are required.");
  await addLink({ title, url, description, slug, category });
  revalidatePath("/admin");
  revalidatePath("/links");
}

export async function updateLink(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const oldUrl = String(formData.get("url") ?? "").trim();
  let url = oldUrl;
  const description = String(formData.get("description") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const pdfFile = formData.get("pdfFile");

  if (pdfFile && typeof pdfFile === "object" && pdfFile.size > 0) {
    const uploadedUrl = await uploadPdf(pdfFile);
    if (uploadedUrl) {
      url = uploadedUrl;
      if (oldUrl && oldUrl !== uploadedUrl) {
        await deletePdfFromStorage(oldUrl);
      }
    }
  } else {
    url = assertSafeUrl(url);
  }

  if (!id || !title || !url) throw new Error("Title and URL are required.");
  await updateLinkById(id, { title, url, description, slug, category });
  revalidatePath("/admin");
  revalidatePath("/links");
}

export async function toggleLink(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await toggleLinkById(id);
  revalidatePath("/admin");
  revalidatePath("/links");
}

export async function deleteLink(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await deleteLinkById(id);
  revalidatePath("/admin");
  revalidatePath("/links");
}

export async function restoreLink(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await restoreLinkById(id);
  revalidatePath("/admin");
  revalidatePath("/links");
}

export async function permanentDeleteLink(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await permanentDeleteLinkById(id);
  revalidatePath("/admin");
  revalidatePath("/links");
}

export async function moveLink(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  const direction = String(formData.get("direction") ?? "up");
  if (!id) return;
  await moveLinkById(id, direction === "down" ? "down" : "up");
  revalidatePath("/admin");
  revalidatePath("/links");
}

function revalidateBlogRoutes(slug) {
  revalidatePath("/admin");
  revalidatePath("/blogs");
  if (slug) revalidatePath(`/blogs/${slug}`);
  revalidatePath("/sitemap.xml");
}

export async function createBlog(formData) {
  await assertLinkManager();
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const tags = String(formData.get("tags") ?? "").trim();
  const cover_image = String(formData.get("cover_image") ?? "").trim();
  const source_url = String(formData.get("source_url") ?? "").trim();
  const is_published = formData.get("is_published") !== "off";

  if (!title || !content) {
    throw new Error("Blog title and content are required.");
  }
  if (source_url) assertSafeUrl(source_url);

  const blog = await addBlog({
    title,
    slug,
    summary,
    content,
    category,
    tags,
    cover_image,
    source_url,
    is_published,
  });
  revalidateBlogRoutes(blog.slug);
}

export async function updateBlog(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const slug = String(formData.get("slug") ?? "").trim();
  const summary = String(formData.get("summary") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const tags = String(formData.get("tags") ?? "").trim();
  const cover_image = String(formData.get("cover_image") ?? "").trim();
  const source_url = String(formData.get("source_url") ?? "").trim();
  if (!id || !title || !content) {
    throw new Error("Blog ID, title, and content are required.");
  }
  if (source_url) assertSafeUrl(source_url);

  const blog = await updateBlogById(id, {
    title,
    slug,
    summary,
    content,
    category,
    tags,
    cover_image,
    source_url,
  });
  revalidateBlogRoutes(blog.slug);
}

export async function toggleBlog(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await toggleBlogById(id);
  revalidateBlogRoutes();
}

export async function deleteBlog(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await deleteBlogById(id);
  revalidateBlogRoutes();
}

export async function restoreBlog(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await restoreBlogById(id);
  revalidateBlogRoutes();
}

export async function permanentDeleteBlog(formData) {
  await assertLinkManager();
  const id = String(formData.get("id") ?? "");
  if (!id) return;
  await permanentDeleteBlogById(id);
  revalidateBlogRoutes();
}
