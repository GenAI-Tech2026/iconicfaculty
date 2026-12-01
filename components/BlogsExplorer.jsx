"use client";
import { useMemo, useState } from "react";
import Link from "next/link";

const CATEGORIES = [
  "All",
  "EAMCET Prep",
  "Counselling & Cutoffs",
  "College Reviews",
  "IPE & Boards",
  "JEE & B.Tech",
];

function estimateReadMinutes(text) {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

export default function BlogsExplorer({ blogs = [] }) {
  const [cat, setCat] = useState("All");
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const map = { All: blogs.length };
    for (const c of CATEGORIES.slice(1)) {
      map[c] = blogs.filter((b) => b.category === c).length;
    }
    return map;
  }, [blogs]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter((b) => {
      if (cat !== "All" && b.category !== cat) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        (b.summary || "").toLowerCase().includes(q) ||
        (b.tags || []).some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [blogs, cat, query]);

  const featured = cat === "All" && !query.trim() && filtered.length > 0 ? filtered[0] : null;
  const gridPosts = featured ? filtered.slice(1) : filtered;

  return (
    <div className="ed-container" style={{ display: "grid", gap: "24px" }}>
      {/* Filter & Search Bar Card (mirrors newagecolleges.co.in/blog) */}
      <div
        className="ed-card"
        style={{
          padding: "16px 20px",
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div
          className="video-filter-row"
          style={{ marginBottom: 0 }}
          role="tablist"
          aria-label="Filter blogs by category"
        >
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              className={`video-filter-pill ${cat === c ? "active" : ""}`}
              onClick={() => setCat(c)}
            >
              {c}{" "}
              <span style={{ opacity: 0.75, fontSize: "11.5px", marginLeft: "4px" }}>
                {counts[c] ?? 0}
              </span>
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles, exams, colleges..."
          aria-label="Search articles"
          style={{
            padding: "9px 14px",
            borderRadius: "999px",
            border: "1px solid var(--line-solid)",
            background: "var(--bg-gray)",
            fontSize: "13px",
            minWidth: "240px",
            color: "var(--ink)",
          }}
        />
      </div>

      {/* Featured Horizontal Split Post Card */}
      {featured && (
        <Link
          href={`/blogs/${featured.slug}`}
          className="ed-card"
          style={{
            padding: 0,
            overflow: "hidden",
            textDecoration: "none",
            color: "inherit",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            alignItems: "stretch",
          }}
        >
          <div style={{ position: "relative", minHeight: "260px", background: "var(--bg-gray)" }}>
            <img
              src={featured.cover_image || "/images/exam-toolkit.jpg"}
              alt={featured.title}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            <span
              style={{
                position: "absolute",
                top: "14px",
                left: "14px",
                background: "var(--accent)",
                color: "#fff",
                fontSize: "11px",
                fontWeight: 600,
                padding: "4px 10px",
                borderRadius: "999px",
              }}
            >
              Featured {featured.category}
            </span>
          </div>

          <div
            style={{
              padding: "26px 28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "16px",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
                <span className="rank-pill">{featured.category}</span>
                <span style={{ fontSize: "12.5px", color: "var(--ink-subtle)" }}>
                  {formatDate(featured.published_at)}
                </span>
                <span style={{ fontSize: "12.5px", fontWeight: 600, color: "var(--accent)" }}>
                  · {estimateReadMinutes(featured.content)} min read
                </span>
              </div>

              <h2 style={{ fontSize: "24px", fontWeight: 600, lineHeight: 1.24, color: "var(--ink)", margin: "0 0 10px" }}>
                {featured.title}
              </h2>

              {featured.summary && (
                <p style={{ fontSize: "14.5px", color: "var(--ink-muted)", lineHeight: 1.6, margin: "0 0 14px" }}>
                  {featured.summary}
                </p>
              )}

              {(featured.tags || []).length > 0 && (
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {featured.tags.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      style={{
                        fontSize: "11.5px",
                        padding: "3px 9px",
                        borderRadius: "999px",
                        background: "var(--bg-gray)",
                        border: "1px solid var(--line)",
                        color: "var(--ink-muted)",
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="ed-link-chevron">
              <span>Read complete guide</span>
              <span aria-hidden="true">&rsaquo;</span>
            </div>
          </div>
        </Link>
      )}

      {/* 3-Column Card Grid */}
      {filtered.length === 0 ? (
        <div className="ed-card" style={{ textAlign: "center", padding: "48px 24px" }}>
          <p className="ed-lead" style={{ margin: "0 auto" }}>
            No matching articles found. Try clearing your filter or search term.
          </p>
        </div>
      ) : gridPosts.length > 0 ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(310px, 1fr))",
            gap: "24px",
          }}
        >
          {gridPosts.map((blog) => (
            <Link
              key={blog.id}
              href={`/blogs/${blog.slug}`}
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
                <div style={{ position: "relative", aspectRatio: "16 / 9", background: "var(--bg-gray)" }}>
                  <img
                    src={blog.cover_image || "/images/exam-toolkit.jpg"}
                    alt={blog.title}
                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                  />
                  <span
                    style={{
                      position: "absolute",
                      top: "12px",
                      left: "12px",
                      background: "rgba(255, 255, 255, 0.94)",
                      color: "var(--ink)",
                      fontSize: "10.5px",
                      fontWeight: 700,
                      letterSpacing: "0.04em",
                      textTransform: "uppercase",
                      padding: "4px 9px",
                      borderRadius: "999px",
                      border: "1px solid var(--line)",
                    }}
                  >
                    {blog.category}
                  </span>
                </div>

                <div style={{ padding: "18px 20px 8px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", marginBottom: "8px", fontSize: "12px" }}>
                    <span style={{ color: "var(--ink-subtle)" }}>{formatDate(blog.published_at)}</span>
                    <span style={{ fontWeight: 600, color: "var(--accent)" }}>
                      · {estimateReadMinutes(blog.content)} min read
                    </span>
                  </div>

                  <h2 style={{ fontSize: "18.5px", fontWeight: 600, lineHeight: 1.32, color: "var(--ink)", margin: "0 0 8px" }}>
                    {blog.title}
                  </h2>

                  {blog.summary && (
                    <p style={{ fontSize: "13.5px", color: "var(--ink-muted)", lineHeight: 1.55, margin: "0 0 12px" }}>
                      {blog.summary}
                    </p>
                  )}

                  {(blog.tags || []).length > 0 && (
                    <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                      {blog.tags.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          style={{
                            fontSize: "11px",
                            padding: "2px 8px",
                            borderRadius: "999px",
                            background: "var(--bg-gray)",
                            border: "1px solid var(--line)",
                            color: "var(--ink-muted)",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="ed-link-chevron" style={{ padding: "12px 20px 18px" }}>
                <span>Read guide</span>
                <span aria-hidden="true">&rsaquo;</span>
              </div>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}
