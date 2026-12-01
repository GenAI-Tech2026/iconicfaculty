import { requireLinkManager } from "../../lib/auth";
import { getAllLinks, getTrashedLinks, getEvents } from "../../lib/links-store";
import { getAllBlogs, getTrashedBlogs } from "../../lib/blogs-store";
import { AdminStudio } from "./AdminStudio";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Studio — Iconic Faculty",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const profile = await requireLinkManager();
  const [links, trashedLinks, events, blogs, trashedBlogs] = await Promise.all([
    getAllLinks(),
    getTrashedLinks(),
    getEvents(),
    getAllBlogs(),
    getTrashedBlogs(),
  ]);
  return (
    <AdminStudio
      links={links}
      trashedLinks={trashedLinks}
      events={events}
      blogs={blogs}
      trashedBlogs={trashedBlogs}
      adminName={profile.full_name || profile.email || "Admin"}
    />
  );
}
