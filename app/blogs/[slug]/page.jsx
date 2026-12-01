import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "../../../components/Navbar";
import Footer from "../../../components/Footer";
import { BlogArticleBody, extractHeadings } from "../../../components/BlogContent";
import BlogStickySidebar from "../../../components/BlogStickySidebar";
import { getBlogBySlug, getPublishedBlogs } from "../../../lib/blogs-store";
import { getActiveLinks } from "../../../lib/links-store";

export const dynamic = "force-dynamic";

function estimateReadMinutes(text) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);
  if (!blog) {
    return { title: "Article Not Found | Iconic Faculty" };
  }
  return {
    title: `${blog.title} | Iconic Faculty`,
    description: blog.summary || blog.title,
    alternates: { canonical: `/blogs/${blog.slug}` },
    openGraph: {
      title: blog.title,
      description: blog.summary || blog.title,
      type: "article",
      publishedTime: blog.published_at,
      modifiedTime: blog.updated_at || blog.published_at,
      authors: [blog.author || "Iconic Faculty"],
      images: blog.cover_image ? [{ url: blog.cover_image }] : undefined,
    },
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const [blog, allLinks, recentBlogs] = await Promise.all([
    getBlogBySlug(slug),
    getActiveLinks(),
    getPublishedBlogs(),
  ]);

  if (!blog) notFound();

  const headings = extractHeadings(blog.content);
  const readMins = estimateReadMinutes(blog.content);
  const relatedLinks = allLinks.slice(0, 4);
  const moreBlogs = recentBlogs.filter((b) => b.slug !== blog.slug).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: blog.title,
    description: blog.summary || blog.title,
    datePublished: blog.published_at,
    dateModified: blog.updated_at || blog.published_at,
    author: {
      "@type": "Organization",
      name: blog.author || "Iconic Faculty",
      url: "https://iconicfaculty.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Iconic Faculty",
      url: "https://iconicfaculty.com",
    },
    mainEntityOfPage: `https://iconicfaculty.com/blogs/${blog.slug}`,
    articleSection: blog.category,
    keywords: (blog.tags || []).join(", "),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />

      <main id="top" style={{ background: "#FCFBFF" }}>
        {/* Hero Header Band (mirrors newagecolleges.co.in/blog/[slug]) */}
        <section
          style={{
            background: "linear-gradient(180deg, rgba(143, 17, 30, 0.05) 0%, #FFFFFF 100%)",
            borderBottom: "1px solid var(--line)",
            padding: "32px 0 36px",
          }}
        >
          <div className="ed-container" style={{ maxWidth: "1088px" }}>
            <div style={{ fontSize: "12.5px", color: "var(--ink-subtle)", display: "flex", gap: "6px", alignItems: "center", flexWrap: "wrap" }}>
              <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link>
              <span>&rsaquo;</span>
              <Link href="/blogs" style={{ color: "inherit", textDecoration: "none" }}>Blogs</Link>
              <span>&rsaquo;</span>
              <span style={{ color: "var(--ink)", fontWeight: 500 }}>{blog.title}</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap", marginTop: "18px", marginBottom: "14px" }}>
              <span className="rank-pill">{blog.category}</span>
              <span
                style={{
                  fontSize: "12px",
                  fontWeight: 600,
                  color: "var(--ink-muted)",
                  padding: "4px 10px",
                  borderRadius: "999px",
                  background: "#fff",
                  border: "1px solid var(--line)",
                }}
              >
                {readMins} min read
              </span>
              {headings.length > 0 && (
                <a
                  href="#toc-mobile"
                  style={{
                    fontSize: "12px",
                    fontWeight: 600,
                    color: "var(--accent)",
                    textDecoration: "none",
                    padding: "4px 10px",
                    borderRadius: "999px",
                    background: "#fff",
                    border: "1px solid rgba(143, 17, 30, 0.22)",
                  }}
                >
                  {headings.length} sections ↓
                </a>
              )}
            </div>

            <h1 className="ed-h1" style={{ fontSize: "clamp(28px, 3.8vw, 44px)", lineHeight: 1.14, maxWidth: "900px", textAlign: "left" }}>
              {blog.title}
            </h1>

            {blog.summary && (
              <p className="ed-lead" style={{ marginTop: "14px", maxWidth: "820px", textAlign: "left" }}>
                {blog.summary}
              </p>
            )}

            <div
              style={{
                marginTop: "22px",
                paddingTop: "18px",
                borderTop: "1px solid var(--line)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "14px",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <img
                  src="/iconicfaculty.ico"
                  alt="Iconic Faculty"
                  style={{ width: "42px", height: "42px", borderRadius: "50%", objectFit: "cover", border: "1px solid var(--line)" }}
                />
                <div style={{ fontSize: "13px", lineHeight: 1.45 }}>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}>
                    <strong style={{ color: "var(--ink)" }}>{blog.author || "Iconic Faculty"}</strong>
                    <span style={{ color: "var(--accent)" }}>(TS &amp; AP Inter, EAMCET &amp; Counselling)</span>
                  </div>
                  <time dateTime={blog.published_at} style={{ color: "var(--ink-muted)" }}>
                    Published{" "}
                    {new Date(blog.published_at).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </time>
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <Link href="/links" className="ed-pill-outline" style={{ textDecoration: "none" }}>
                  Free PDFs Hub
                </Link>
                <Link href="/blogs" className="ed-pill-outline" style={{ textDecoration: "none" }}>
                  &larr; All Articles
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Centered 2-Column Editorial Grid (708px Article + 340px Sticky Sidebar) */}
        <section style={{ padding: "36px 0 64px" }}>
          <div className="ed-container" style={{ maxWidth: "1088px" }}>
            <div className="blog-article-grid">
              {/* Left Main Column */}
              <div style={{ minWidth: 0, display: "grid", gap: "24px" }}>
                {/* Inline TOC shown on tablet/mobile (<1080px) */}
                {headings.length > 0 && (
                  <nav id="toc-mobile" className="ed-card blog-toc-inline" style={{ padding: "20px 22px" }}>
                    <div
                      style={{
                        fontSize: "11px",
                        fontWeight: 800,
                        letterSpacing: "0.08em",
                        textTransform: "uppercase",
                        color: "var(--accent)",
                        marginBottom: "10px",
                      }}
                    >
                      ON THIS PAGE ({headings.length} SECTIONS)
                    </div>
                    <ol style={{ margin: 0, paddingLeft: "20px", display: "grid", gap: "6px", fontSize: "14px" }}>
                      {headings.map((h) => (
                        <li key={h.id}>
                          <a href={`#${h.id}`} style={{ color: "var(--ink)", textDecoration: "none", fontWeight: 500 }}>
                            {h.text}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}

                <article
                  className="ed-card"
                  style={{
                    padding: "clamp(22px, 4vw, 40px)",
                    borderRadius: "24px",
                  }}
                >
                  <BlogArticleBody
                    content={blog.content}
                    coverImage={blog.cover_image}
                    coverAlt={blog.title}
                  />

                  {blog.source_url && (
                    <div
                      style={{
                        marginTop: "26px",
                        padding: "16px 18px",
                        borderRadius: "14px",
                        background: "var(--bg-tint)",
                        borderLeft: "4px solid var(--accent)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "12px",
                        flexWrap: "wrap",
                      }}
                    >
                      <span style={{ fontSize: "14px", color: "var(--ink)" }}>
                        Original video explanation / source reference:
                      </span>
                      <a
                        href={blog.source_url}
                        target="_blank"
                        rel="noreferrer"
                        className="ed-link-chevron"
                      >
                        <span>Open Video / Source</span>
                        <span aria-hidden="true">&rsaquo;</span>
                      </a>
                    </div>
                  )}

                  {(blog.tags || []).length > 0 && (
                    <div style={{ marginTop: "26px", paddingTop: "18px", borderTop: "1px solid var(--line)" }}>
                      <div style={{ fontSize: "11.5px", fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--ink-subtle)", marginBottom: "10px" }}>
                        Topics:
                      </div>
                      <div className="ed-chip-row">
                        {blog.tags.map((t) => (
                          <span key={t} className="ed-chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </article>

                {/* Author Verification Box */}
                <div className="ed-card" style={{ padding: "24px", display: "grid", gap: "12px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
                    <img
                      src="/iconicfaculty.ico"
                      alt="Iconic Faculty"
                      style={{ width: "44px", height: "44px", borderRadius: "50%", objectFit: "cover", border: "1px solid var(--line)" }}
                    />
                    <div>
                      <strong style={{ display: "block", fontSize: "15.5px", color: "var(--ink)" }}>
                        Written by {blog.author || "Iconic Faculty"}
                      </strong>
                      <span style={{ fontSize: "13px", color: "var(--ink-muted)" }}>
                        15+ Yrs TS &amp; AP Intermediate, EAMCET, JEE &amp; Counselling Guidance · Zero Paid Batches
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <Link href="/talks" className="ed-chip" style={{ textDecoration: "none" }}>
                      Strategy Talks &rsaquo;
                    </Link>
                    <Link href="/links" className="ed-chip" style={{ textDecoration: "none" }}>
                      Free PDFs Hub &rsaquo;
                    </Link>
                    <a
                      href="https://wa.me/917780218068"
                      target="_blank"
                      rel="noreferrer"
                      className="ed-chip"
                      style={{ textDecoration: "none" }}
                    >
                      Ask Doubts on WhatsApp &rsaquo;
                    </a>
                  </div>
                </div>

                {/* Connected PDFs & Official Links */}
                {relatedLinks.length > 0 && (
                  <div id="connected-pdfs" className="ed-card" style={{ padding: "24px" }}>
                    <div className="ed-section-head" style={{ marginBottom: "14px" }}>
                      <h2 className="ed-h2" style={{ fontSize: "22px" }}>
                        Connected <span className="ed-h2-muted">PDFs &amp; Official Links</span>
                      </h2>
                      <Link href="/links" className="ed-link-chevron">
                        <span>Open Free PDFs Hub</span>
                        <span aria-hidden="true">&rsaquo;</span>
                      </Link>
                    </div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                        gap: "12px",
                      }}
                    >
                      {relatedLinks.map((l) => (
                        <a
                          key={l.id}
                          href={l.slug ? `/l/${l.slug}` : l.url}
                          target="_blank"
                          rel="noreferrer"
                          style={{
                            padding: "14px 16px",
                            borderRadius: "14px",
                            border: "1px solid var(--line)",
                            background: "var(--bg-gray)",
                            textDecoration: "none",
                            color: "var(--ink)",
                            display: "grid",
                            gap: "4px",
                          }}
                        >
                          <strong style={{ fontSize: "14px" }}>{l.title}</strong>
                          {l.description && (
                            <span style={{ fontSize: "12.5px", color: "var(--ink-muted)" }}>
                              {l.description}
                            </span>
                          )}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Sticky Sidebar (340px on desktop) */}
              <BlogStickySidebar headings={headings} tags={blog.tags || []} />
            </div>

            {/* Continue Reading (4-Column Full-Width Grid) */}
            {moreBlogs.length > 0 && (
              <aside style={{ marginTop: "48px", paddingTop: "32px", borderTop: "1px solid var(--line)" }}>
                <div className="ed-section-head" style={{ marginBottom: "18px" }}>
                  <h2 className="ed-h2" style={{ fontSize: "24px" }}>
                    Continue <span className="ed-h2-muted">Reading</span>
                  </h2>
                  <Link href="/blogs" className="ed-link-chevron">
                    <span>View all articles</span>
                    <span aria-hidden="true">&rsaquo;</span>
                  </Link>
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                    gap: "18px",
                  }}
                >
                  {moreBlogs.map((b) => (
                    <Link
                      key={b.id}
                      href={`/blogs/${b.slug}`}
                      className="ed-card"
                      style={{
                        padding: 0,
                        overflow: "hidden",
                        textDecoration: "none",
                        color: "inherit",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                      }}
                    >
                      <div>
                        <div style={{ aspectRatio: "16 / 9", background: "var(--bg-gray)" }}>
                          <img
                            src={b.cover_image || "/images/exam-toolkit.jpg"}
                            alt={b.title}
                            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                          />
                        </div>
                        <div style={{ padding: "16px 18px 8px" }}>
                          <span className="rank-pill">{b.category}</span>
                          <h3 style={{ fontSize: "16px", fontWeight: 600, margin: "10px 0 6px", lineHeight: 1.32 }}>
                            {b.title}
                          </h3>
                          {b.summary && (
                            <p style={{ fontSize: "13px", color: "var(--ink-muted)", margin: 0, lineHeight: 1.5 }}>
                              {b.summary}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="ed-link-chevron" style={{ padding: "10px 18px 16px" }}>
                        <span>Read</span>
                        <span aria-hidden="true">&rsaquo;</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </aside>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
