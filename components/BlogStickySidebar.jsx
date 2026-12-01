"use client";

import React from "react";
import Link from "next/link";

export default function BlogStickySidebar({ headings = [], tags = [] }) {
  const [readPct, setReadPct] = React.useState(0);
  const [activeId, setActiveId] = React.useState(headings[0]?.id || "");

  React.useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setReadPct(max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0);

      let current = headings[0]?.id || "";
      for (const item of headings) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 120) {
          current = item.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [headings]);

  return (
    <aside className="blog-sidebar" aria-label="Article navigation and toolkit">
      {headings.length > 0 && (
        <nav
          aria-label="In-page topic navigation"
          className="ed-card"
          style={{ padding: "20px", display: "grid", gap: "14px" }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
            <span
              style={{
                fontSize: "11px",
                fontWeight: 800,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--accent)",
              }}
            >
              ON THIS PAGE
            </span>
            <span
              className="tabular-nums"
              style={{
                fontSize: "11px",
                fontWeight: 700,
                padding: "3px 9px",
                borderRadius: "999px",
                background: "var(--bg-tint)",
                color: "var(--accent)",
              }}
            >
              {readPct}% read
            </span>
          </div>

          <div
            style={{
              height: "5px",
              borderRadius: "999px",
              background: "var(--bg-gray)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${readPct}%`,
                height: "100%",
                background: "var(--accent)",
                borderRadius: "999px",
                transition: "width 0.15s ease",
              }}
            />
          </div>

          <ol
            style={{
              margin: 0,
              padding: 0,
              listStyle: "none",
              display: "grid",
              gap: "6px",
              maxHeight: "50vh",
              overflowY: "auto",
            }}
          >
            {headings.map((h, i) => {
              const isActive = activeId === h.id;
              return (
                <li key={h.id}>
                  <a
                    href={`#${h.id}`}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                      padding: "8px 10px",
                      borderRadius: "10px",
                      textDecoration: "none",
                      fontSize: "13px",
                      lineHeight: 1.38,
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? "var(--accent)" : "var(--ink-muted)",
                      background: isActive ? "var(--bg-tint)" : "transparent",
                      border: isActive ? "1px solid rgba(143, 17, 30, 0.2)" : "1px solid transparent",
                    }}
                  >
                    <span
                      className="tabular-nums"
                      style={{
                        flexShrink: 0,
                        width: "22px",
                        height: "22px",
                        borderRadius: "6px",
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "11px",
                        fontWeight: 700,
                        background: isActive ? "var(--accent)" : "var(--bg-gray)",
                        color: isActive ? "#fff" : "var(--ink-muted)",
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>{h.text}</span>
                  </a>
                </li>
              );
            })}
          </ol>

          <div
            style={{
              paddingTop: "10px",
              borderTop: "1px solid var(--line)",
              display: "flex",
              justifyContent: "space-between",
              fontSize: "12px",
            }}
          >
            <a href="#top" style={{ color: "var(--ink-muted)", textDecoration: "none", fontWeight: 500 }}>
              ↑ Back to top
            </a>
            <a href="#connected-pdfs" style={{ color: "var(--accent-link)", textDecoration: "none", fontWeight: 600 }}>
              Free PDFs ↓
            </a>
          </div>
        </nav>
      )}

      {tags.length > 0 && (
        <div className="ed-card" style={{ padding: "18px 20px" }}>
          <div
            style={{
              fontSize: "11px",
              fontWeight: 800,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "var(--ink-subtle)",
              marginBottom: "10px",
            }}
          >
            TOPICS COVERED · {tags.length}
          </div>
          <div className="ed-chip-row">
            {tags.map((t) => (
              <span key={t} className="ed-chip">
                {t}
              </span>
            ))}
          </div>
        </div>
      )}

      <div
        style={{
          borderRadius: "20px",
          padding: "22px 20px",
          background: "linear-gradient(155deg, #8F111E 0%, #590811 100%)",
          color: "#fff",
          display: "grid",
          gap: "12px",
        }}
      >
        <span
          style={{
            fontSize: "10.5px",
            fontWeight: 700,
            letterSpacing: "0.09em",
            textTransform: "uppercase",
            opacity: 0.85,
          }}
        >
          2026 EXAMS TOOLKIT
        </span>
        <strong style={{ fontSize: "17px", lineHeight: 1.3 }}>
          Plan Your Rank, Cutoffs &amp; Formula Sheets
        </strong>
        <Link
          href="/links"
          style={{
            background: "#fff",
            color: "#8F111E",
            borderRadius: "999px",
            padding: "10px 14px",
            textAlign: "center",
            fontWeight: 600,
            fontSize: "13px",
            textDecoration: "none",
          }}
        >
          Open Free PDFs Hub &rarr;
        </Link>
        <div style={{ display: "grid", gap: "8px" }}>
          <Link
            href="/#rank-estimator"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderRadius: "10px",
              padding: "9px 12px",
              fontSize: "12.5px",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Marks vs. Rank Estimator
          </Link>
          <Link
            href="/talks"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderRadius: "10px",
              padding: "9px 12px",
              fontSize: "12.5px",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Watch Strategy Talks
          </Link>
          <a
            href="https://wa.me/917780218068"
            target="_blank"
            rel="noreferrer"
            style={{
              background: "rgba(255,255,255,0.12)",
              color: "#fff",
              borderRadius: "10px",
              padding: "9px 12px",
              fontSize: "12.5px",
              fontWeight: 500,
              textDecoration: "none",
            }}
          >
            Ask Doubts on WhatsApp
          </a>
        </div>
      </div>
    </aside>
  );
}
