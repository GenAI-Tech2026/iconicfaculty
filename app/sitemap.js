import { getPublishedBlogs } from "../lib/blogs-store";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const base = "https://iconicfaculty.com";
  const now = new Date();
  const blogs = await getPublishedBlogs();

  return [
    { url: `${base}/`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.85 },
    { url: `${base}/talks`, lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/blogs`, lastModified: now, changeFrequency: "daily", priority: 0.95 },
    ...blogs.map((b) => ({
      url: `${base}/blogs/${b.slug}`,
      lastModified: new Date(b.updated_at || b.published_at || now),
      changeFrequency: "weekly",
      priority: 0.8,
    })),
    { url: `${base}/links`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${base}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];
}
