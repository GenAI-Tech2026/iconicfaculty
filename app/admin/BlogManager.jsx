"use client";

import React from "react";
import Link from "next/link";
import { createBlog, updateBlog, toggleBlog, deleteBlog } from "./actions";
import { BlogArticleBody } from "../../components/BlogContent";

const BLOG_CATS = [
  "EAMCET Prep",
  "Counselling & Cutoffs",
  "College Reviews",
  "IPE & Boards",
  "JEE & B.Tech",
];

const PRESET_IMAGES = [
  { label: "Maths", url: "/images/exam-toolkit.jpg" },
  { label: "Physics", url: "/images/physics-toolkit.jpg" },
  { label: "Chemistry", url: "/images/chemistry-toolkit.jpg" },
  { label: "Counselling", url: "/images/about-mentorship.jpg" },
];

function useUndoableState(initialValue) {
  const [history, setHistory] = React.useState({
    past: [],
    present: initialValue,
    future: [],
  });

  const setState = React.useCallback((updater) => {
    setHistory((h) => {
      const next = typeof updater === "function" ? updater(h.present) : updater;
      if (JSON.stringify(next) === JSON.stringify(h.present)) return h;
      return {
        past: [...h.past.slice(-49), h.present],
        present: next,
        future: [],
      };
    });
  }, []);

  const undo = React.useCallback(() => {
    setHistory((h) => {
      if (h.past.length === 0) return h;
      const previous = h.past[h.past.length - 1];
      return {
        past: h.past.slice(0, -1),
        present: previous,
        future: [h.present, ...h.future],
      };
    });
  }, []);

  const redo = React.useCallback(() => {
    setHistory((h) => {
      if (h.future.length === 0) return h;
      const next = h.future[0];
      return {
        past: [...h.past, h.present],
        present: next,
        future: h.future.slice(1),
      };
    });
  }, []);

  const reset = React.useCallback((val) => {
    setHistory({ past: [], present: val, future: [] });
  }, []);

  return {
    state: history.present,
    setState,
    undo,
    redo,
    reset,
    canUndo: history.past.length > 0,
    canRedo: history.future.length > 0,
  };
}

function handleUndoRedoKeyDown(e, { undo, redo, canUndo, canRedo }) {
  const mod = e.ctrlKey || e.metaKey;
  if (!mod) return;
  const key = e.key.toLowerCase();
  if (key === "z" && !e.shiftKey) {
    if (canUndo) {
      e.preventDefault();
      undo();
    }
  } else if ((key === "z" && e.shiftKey) || key === "y") {
    if (canRedo) {
      e.preventDefault();
      redo();
    }
  }
}

async function uploadImageFile(file) {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/blog-images", { method: "POST", body: fd });
  const data = await res.json();
  if (!res.ok || !data.ok) {
    throw new Error(data.error || "Image upload failed.");
  }
  return data.url;
}

function UndoRedoBar({ undo, redo, canUndo, canRedo }) {
  return (
    <div style={{ display: "inline-flex", gap: "6px", alignItems: "center" }}>
      <button
        type="button"
        className="if-st-btn"
        onClick={undo}
        disabled={!canUndo}
        title="Undo (Ctrl+Z)"
        style={{ opacity: canUndo ? 1 : 0.45, cursor: canUndo ? "pointer" : "not-allowed" }}
      >
        ↶ Undo
      </button>
      <button
        type="button"
        className="if-st-btn"
        onClick={redo}
        disabled={!canRedo}
        title="Redo (Ctrl+Y)"
        style={{ opacity: canRedo ? 1 : 0.45, cursor: canRedo ? "pointer" : "not-allowed" }}
      >
        ↷ Redo
      </button>
    </div>
  );
}

function BlogLivePreview({ state, undoCtrl }) {
  const { title, category, summary, content, cover_image, source_url, tags } = state;
  const tagList = String(tags || "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  return (
    <div
      style={{
        background: "#fff",
        border: "1px solid var(--line)",
        borderRadius: "18px",
        padding: "22px",
        position: "sticky",
        top: "68px",
        maxHeight: "calc(100vh - 96px)",
        overflowY: "auto",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "10px",
        }}
      >
        <span
          style={{
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--accent)",
          }}
        >
          Live Article Preview (16:9 Cover)
        </span>
        <UndoRedoBar {...undoCtrl} />
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
        <span className="rank-pill">{category || "EAMCET Prep"}</span>
        <span style={{ fontSize: "12px", color: "var(--ink-subtle)" }}>By Iconic Faculty</span>
      </div>

      <h3 style={{ fontSize: "24px", fontWeight: 600, lineHeight: 1.18, color: "var(--ink)", margin: "0 0 10px" }}>
        {title || "Your blog headline will appear here..."}
      </h3>

      {summary && (
        <p style={{ fontSize: "14px", color: "var(--ink-muted)", lineHeight: 1.55, margin: "0 0 12px" }}>
          {summary}
        </p>
      )}

      <BlogArticleBody
        content={content || "## Section Heading\n- Add bullet points or paragraphs on the left to preview live."}
        coverImage={cover_image}
        coverAlt={title || "Blog preview"}
      />

      {source_url && (
        <div style={{ marginTop: "16px", fontSize: "12.5px", color: "var(--accent-link)" }}>
          Source link attached: {source_url}
        </div>
      )}

      {tagList.length > 0 && (
        <div className="ed-chip-row" style={{ marginTop: "14px" }}>
          {tagList.map((t) => (
            <span key={t} className="ed-chip">#{t}</span>
          ))}
        </div>
      )}
    </div>
  );
}

function BlogEditorFields({ state, setState, textareaRef }) {
  const [uploadingCover, setUploadingCover] = React.useState(false);
  const [uploadingInline, setUploadingInline] = React.useState(false);
  const [uploadErr, setUploadErr] = React.useState(null);
  const coverInputRef = React.useRef(null);
  const inlineInputRef = React.useRef(null);

  const insertSnippet = (snippet) => {
    const el = textareaRef.current;
    if (!el) {
      setState((s) => ({ ...s, content: `${s.content}\n${snippet}` }));
      return;
    }
    const start = el.selectionStart ?? state.content.length;
    const end = el.selectionEnd ?? state.content.length;
    const next = state.content.slice(0, start) + snippet + state.content.slice(end);
    setState((s) => ({ ...s, content: next }));
    setTimeout(() => {
      el.focus();
      el.setSelectionRange(start + snippet.length, start + snippet.length);
    }, 0);
  };

  const handleCoverUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadErr(null);
    setUploadingCover(true);
    try {
      const url = await uploadImageFile(file);
      setState((s) => ({ ...s, cover_image: url }));
    } catch (ex) {
      setUploadErr(ex instanceof Error ? ex.message : "Upload failed.");
    } finally {
      setUploadingCover(false);
      if (coverInputRef.current) coverInputRef.current.value = "";
    }
  };

  const handleInlineUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadErr(null);
    setUploadingInline(true);
    try {
      const url = await uploadImageFile(file);
      const caption = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      insertSnippet(`\n![${caption}](${url})\n`);
    } catch (ex) {
      setUploadErr(ex instanceof Error ? ex.message : "Inline image upload failed.");
    } finally {
      setUploadingInline(false);
      if (inlineInputRef.current) inlineInputRef.current.value = "";
    }
  };

  return (
    <>
      <div className="if-st-grid2">
        <label>
          <span>Title *</span>
          <input
            name="title"
            placeholder="e.g. TS EAMCET Maths 60+ Marks Roadmap"
            value={state.title}
            onChange={(e) => setState((s) => ({ ...s, title: e.target.value }))}
            required
          />
        </label>
        <label>
          <span>Category</span>
          <select
            name="category"
            value={state.category}
            onChange={(e) => setState((s) => ({ ...s, category: e.target.value }))}
          >
            {BLOG_CATS.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="if-st-grid2">
        <label>
          <span>Slug (optional)</span>
          <input
            name="slug"
            placeholder="ts-eamcet-maths-60-marks-roadmap"
            value={state.slug}
            onChange={(e) => setState((s) => ({ ...s, slug: e.target.value }))}
          />
        </label>
        <label>
          <span>Tags (comma-separated)</span>
          <input
            name="tags"
            placeholder="TS EAMCET, Maths, High Weightage"
            value={state.tags}
            onChange={(e) => setState((s) => ({ ...s, tags: e.target.value }))}
          />
        </label>
      </div>

      <div style={{ display: "grid", gap: "8px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
          <span style={{ fontSize: "12.5px", fontWeight: 500, color: "var(--ink-muted)" }}>
            Cover Image (16:9 / 1920×1080)
          </span>
          <label className="if-st-btn" style={{ flexDirection: "row", cursor: "pointer" }}>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleCoverUpload}
              style={{ display: "none" }}
            />
            {uploadingCover ? "Uploading..." : "↑ Upload Image"}
          </label>
        </div>

        <input
          name="cover_image"
          placeholder="/images/exam-toolkit.jpg or https://..."
          value={state.cover_image}
          onChange={(e) => setState((s) => ({ ...s, cover_image: e.target.value }))}
        />

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", alignItems: "center" }}>
          <span style={{ fontSize: "11.5px", color: "var(--ink-muted)" }}>Presets:</span>
          {PRESET_IMAGES.map((p) => (
            <button
              key={p.url}
              type="button"
              className="if-st-btn"
              onClick={() => setState((s) => ({ ...s, cover_image: p.url }))}
            >
              {p.label}
            </button>
          ))}
        </div>
        {uploadErr && <p style={{ color: "#b91c1c", fontSize: 12.5, margin: 0 }}>{uploadErr}</p>}
      </div>

      <div className="if-st-grid2">
        <label>
          <span>Summary / Meta Excerpt</span>
          <input
            name="summary"
            placeholder="Short 1-2 line summary for students & AI citations"
            value={state.summary}
            onChange={(e) => setState((s) => ({ ...s, summary: e.target.value }))}
          />
        </label>
        <label>
          <span>Source / YouTube URL (optional)</span>
          <input
            name="source_url"
            placeholder="https://www.youtube.com/watch?v=..."
            value={state.source_url}
            onChange={(e) => setState((s) => ({ ...s, source_url: e.target.value }))}
          />
        </label>
      </div>

      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap", marginBottom: "6px" }}>
          <span style={{ fontSize: "12.5px", fontWeight: 500, color: "var(--ink-muted)" }}>
            Article Content *
          </span>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            <button type="button" className="if-st-btn" onClick={() => insertSnippet("\n## Section Heading\n")}>
              + Heading
            </button>
            <button type="button" className="if-st-btn" onClick={() => insertSnippet("\n- Key takeaway point")}>
              + Bullet
            </button>
            <label className="if-st-btn" style={{ flexDirection: "row", cursor: "pointer" }}>
              <input
                ref={inlineInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleInlineUpload}
                style={{ display: "none" }}
              />
              {uploadingInline ? "Uploading..." : "+ Upload Inline Image"}
            </label>
          </div>
        </div>
        <textarea
          ref={textareaRef}
          name="content"
          rows={9}
          value={state.content}
          onChange={(e) => setState((s) => ({ ...s, content: e.target.value }))}
          placeholder={"## Key Takeaways\n- Focus on Matrices, Vectors & 3D, and Calculus.\n- Attempt Chemistry first in 35 minutes."}
          required
          style={{ width: "100%", fontFamily: "inherit", resize: "vertical" }}
        />
      </div>
    </>
  );
}

function BlogItemCard({ blog }) {
  const [editing, setEditing] = React.useState(false);
  const [err, setErr] = React.useState(null);
  const textareaRef = React.useRef(null);
  const undoCtrl = useUndoableState({
    title: blog.title || "",
    category: blog.category || "EAMCET Prep",
    slug: blog.slug || "",
    tags: (blog.tags || []).join(", "),
    cover_image: blog.cover_image || "",
    source_url: blog.source_url || "",
    summary: blog.summary || "",
    content: blog.content || "",
  });

  return (
    <div className={`if-st-card ${blog.is_published ? "" : "is-off"}`}>
      <div className="if-st-card__row">
        <div className="if-st-card__info">
          <div className="if-st-card__top">
            <span className="if-st-card__title">{blog.title}</span>
            <span className="if-st-pill">{blog.category}</span>
            <span className={`if-st-status ${blog.is_published ? "is-live" : "is-hidden"}`}>
              {blog.is_published ? "Published" : "Draft"}
            </span>
          </div>
          <div className="if-st-card__url">/blogs/{blog.slug}</div>
          {blog.summary && <p className="if-st-card__desc">{blog.summary}</p>}
        </div>

        <div className="if-st-actions">
          <Link href={`/blogs/${blog.slug}`} target="_blank" className="if-st-btn">
            View ↗
          </Link>
          <form action={toggleBlog}>
            <input type="hidden" name="id" value={blog.id} />
            <button type="submit" className="if-st-btn">
              {blog.is_published ? "Unpublish" : "Publish"}
            </button>
          </form>
          <button
            type="button"
            className={`if-st-btn ${editing ? "is-active" : ""}`}
            onClick={() => setEditing((v) => !v)}
          >
            {editing ? "Close Editor" : "Edit Side-by-Side"}
          </button>
          <form
            action={deleteBlog}
            onSubmit={(e) => {
              if (!confirm(`Move "${blog.title}" to Recycle Bin? (Kept for 30 days)`)) {
                e.preventDefault();
              }
            }}
          >
            <input type="hidden" name="id" value={blog.id} />
            <button type="submit" className="if-st-btn is-danger" aria-label={`Delete ${blog.title}`}>
              ✕
            </button>
          </form>
        </div>
      </div>

      {editing && (
        <div
          onKeyDown={(e) => handleUndoRedoKeyDown(e, undoCtrl)}
          style={{
            marginTop: "16px",
            paddingTop: "16px",
            borderTop: "1px solid var(--line)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "20px",
            alignItems: "start",
          }}
        >
          <form
            action={async (fd) => {
              setErr(null);
              try {
                await updateBlog(fd);
                setEditing(false);
              } catch (ex) {
                setErr(ex instanceof Error ? ex.message : "Update failed.");
              }
            }}
            className="if-st-edit"
            style={{ marginTop: 0, paddingTop: 0, borderTop: 0 }}
          >
            <input type="hidden" name="id" value={blog.id} />
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px" }}>
              <span style={{ fontSize: "12px", color: "var(--ink-muted)" }}>Edit Article (Ctrl+Z / Ctrl+Y)</span>
              <UndoRedoBar {...undoCtrl} />
            </div>
            {err && <p style={{ color: "#b91c1c", fontSize: 13, margin: 0 }}>{err}</p>}
            <BlogEditorFields state={undoCtrl.state} setState={undoCtrl.setState} textareaRef={textareaRef} />
            <div className="if-st-add__foot">
              <button type="button" className="if-st-btn" onClick={() => setEditing(false)}>
                Cancel
              </button>
              <button type="submit" className="if-st-primary">
                Save Blog
              </button>
            </div>
          </form>

          <BlogLivePreview state={undoCtrl.state} undoCtrl={undoCtrl} />
        </div>
      )}
    </div>
  );
}

const EMPTY_BLOG = {
  title: "",
  category: "EAMCET Prep",
  slug: "",
  tags: "",
  cover_image: "/images/exam-toolkit.jpg",
  source_url: "",
  summary: "",
  content: "",
};

export function BlogManager({ blogs = [] }) {
  const [saving, setSaving] = React.useState(false);
  const [error, setError] = React.useState(null);
  const undoCtrl = useUndoableState(EMPTY_BLOG);
  const textareaRef = React.useRef(null);

  return (
    <div style={{ display: "grid", gap: "24px" }}>
      <div
        onKeyDown={(e) => handleUndoRedoKeyDown(e, undoCtrl)}
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "24px",
          alignItems: "start",
        }}
      >
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (saving) return;
            setError(null);
            setSaving(true);
            try {
              await createBlog(new FormData(e.currentTarget));
              undoCtrl.reset(EMPTY_BLOG);
            } catch (ex) {
              setError(ex instanceof Error ? ex.message : "Failed to publish blog.");
            } finally {
              setSaving(false);
            }
          }}
          className="if-st-add"
          style={{ marginBottom: 0 }}
        >
          <div className="if-st-add__head">
            <h2>+ Write &amp; Publish Blog</h2>
            <UndoRedoBar {...undoCtrl} />
          </div>
          {error && <p style={{ color: "#b91c1c", fontSize: 13, margin: 0 }}>{error}</p>}

          <BlogEditorFields state={undoCtrl.state} setState={undoCtrl.setState} textareaRef={textareaRef} />

          <div className="if-st-add__foot">
            <button type="submit" disabled={saving} className="if-st-primary">
              {saving ? "Publishing..." : "Publish Blog"}
            </button>
          </div>
        </form>

        <BlogLivePreview state={undoCtrl.state} undoCtrl={undoCtrl} />
      </div>

      <div className="if-st-list">
        <div className="if-st-list__head">
          <h2>All Blogs ({blogs.length})</h2>
          <Link href="/blogs" target="_blank" className="if-st-btn">
            Open Public /blogs ↗
          </Link>
        </div>
        {blogs.length === 0 ? (
          <p className="if-an__empty">No blogs yet. Publish your first article above.</p>
        ) : (
          blogs.map((b) => <BlogItemCard key={b.id} blog={b} />)
        )}
      </div>
    </div>
  );
}
