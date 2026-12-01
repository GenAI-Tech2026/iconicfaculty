"use client";
import { useEffect, useState } from "react";

const VIDEOS = [
  { id: "IhCK9pAgDns", title: "10 Cheat Codes for EAMCET 2026", subtitle: "TS & AP EAPCET", cat: "EAMCET Prep" },
  { id: "Kv7mBNOKg3Y", title: "TG EAPCET Marks vs Rank & Normalization", subtitle: "EXPECTED RANK", cat: "Counselling & Cutoffs" },
  { id: "XjfLrgMUXOs", title: "Top 15 Engineering Colleges in TS", subtitle: "CUTOFFS & PACKAGES", cat: "College Reviews" },
  { id: "NGEe3OSmQAc", title: "TS Inter 1st Year New Syllabus 2026", subtitle: "PRACTICALS & ABL PATTERN", cat: "IPE & Boards" },
  { id: "1p1xUWuVijU", title: "EAMCET Exam Hall 40-60-60 Strategy", subtitle: "TIME MANAGEMENT", cat: "EAMCET Prep" },
  { id: "sVAwMAaErCc", title: "Score 60+ Marks in EAMCET Maths", subtitle: "HIGH WEIGHTAGE", cat: "EAMCET Prep" },
  { id: "UbVqQIIHRx4", title: "Score 30+ Marks in EAMCET Physics", subtitle: "40 DAYS PLAN", cat: "EAMCET Prep" },
  { id: "hLCQYcXsrxY", title: "Score 30+ Marks in EAMCET Chemistry", subtitle: "5K RANK PLAN", cat: "EAMCET Prep" },
  { id: "18cc91phXmQ", title: "Rank vs College Cutoffs TS EAMCET", subtitle: "TOP COLLEGES", cat: "Counselling & Cutoffs" },
  { id: "3lvKc1FbJMg", title: "TG EAMCET 5-Step Counselling Process", subtitle: "SLOT BOOKING & OPTIONS", cat: "Counselling & Cutoffs" },
  { id: "3qAp7YzK1LE", title: "AP EAPCET 3-Layer Web Options Guide", subtitle: "SEAT ALLOTMENT", cat: "Counselling & Cutoffs" },
  { id: "2HwAJSLEs4M", title: "B.Tech Fee Hike & Reimbursement Rules", subtitle: "TAFRC & HIGH COURT", cat: "Counselling & Cutoffs" },
  { id: "Rb5WROM-GFw", title: "TS EAMCET Counselling Documents List", subtitle: "HLC VERIFICATION", cat: "Counselling & Cutoffs" },
  { id: "Gr74AvZr2Tk", title: "Top 10 Engineering Colleges in AP", subtitle: "FEES & PLACEMENTS", cat: "College Reviews" },
  { id: "YmjY9zzWMjo", title: "KMIT Hyderabad Honest Review", subtitle: "8.26 LPA AVG · CUTOFFS", cat: "College Reviews" },
  { id: "GKCkdPAeOEU", title: "Andhra University Vizag Review", subtitle: "100 YRS LEGACY · 84 LPA", cat: "College Reviews" },
  { id: "D6dOPYE7jRM", title: "NIAT Campus & Program Review", subtitle: "PROS, FEES & CODING FOCUS", cat: "College Reviews" },
  { id: "Kr4sDrehg5I", title: "Last 10 Days IPE 450+ Marks Plan", subtitle: "AP & TS IPE 2026", cat: "IPE & Boards" },
  { id: "_Z01mcRd-EI", title: "Inter Maths 1A & 1B 75/75 Strategy", subtitle: "TS IPE MATHS", cat: "IPE & Boards" },
  { id: "mIhA9Rveqas", title: "Jr Physics 1st Year Full Marks", subtitle: "AP & TS IPE", cat: "IPE & Boards" },
  { id: "Bdafsh-a7WI", title: "JEE Mains 2027 5-Month 99%ile Roadmap", subtitle: "AUG–JAN PLAN", cat: "JEE & B.Tech" },
  { id: "y2itn-CyiCk", title: "B.Tech 1st Year 40 LPA Roadmap", subtitle: "CGPA, SKILLS & GITHUB", cat: "JEE & B.Tech" },
  { id: "LX141SpUGi4", title: "CSE vs CSE Specialisations vs ECE", subtitle: "PLACEMENTS & FUTURE", cat: "JEE & B.Tech" },
];

const CATEGORIES = ["All", "EAMCET Prep", "Counselling & Cutoffs", "College Reviews", "IPE & Boards", "JEE & B.Tech"];

export default function VideoShowcase({ layout = "track", limit = null }) {
  const [cat, setCat] = useState("All");
  const [activeVideo, setActiveVideo] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const requested = new URLSearchParams(window.location.search).get("cat");
    if (requested && CATEGORIES.includes(requested)) {
      setCat(requested);
    }
  }, []);

  const filtered = cat === "All" ? VIDEOS : VIDEOS.filter((v) => v.cat === cat);
  const visible = limit ? filtered.slice(0, limit) : filtered;

  useEffect(() => {
    if (!activeVideo) return;
    const onKey = (e) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [activeVideo]);

  return (
    <>
      <div className="ed-container">
        <div className="video-filter-row" role="tablist" aria-label="Filter video talks">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={cat === c}
              className={`video-filter-pill ${cat === c ? "active" : ""}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div
        className={
          layout === "grid"
            ? "ed-container"
            : "videos-track-container reveal-right"
        }
        style={layout === "grid" ? undefined : { "--delay": "0.25s" }}
      >
        <div className={layout === "grid" ? "videos-grid" : "videos-track"}>
          {visible.map((video, index) => (
            <button
              type="button"
              key={video.id}
              onClick={() => setActiveVideo(video)}
              className="video-card-clean"
              aria-label={`Play ${video.title}`}
            >
              <div className="video-thumb-wrap">
                <div
                  className="video-bg"
                  style={{
                    backgroundImage: `url(https://img.youtube.com/vi/${video.id}/maxresdefault.jpg), url(https://img.youtube.com/vi/${video.id}/hqdefault.jpg)`,
                  }}
                />
                <span className="video-badge">{(index + 1).toString().padStart(2, "0")}</span>
                <span className="video-play-chip">▶ Watch</span>
              </div>
              <div className="video-card-body">
                <span className="video-cat-tag">{video.cat}</span>
                <h4>{video.title}</h4>
                <div className="video-card-foot">
                  <span>{video.subtitle}</span>
                  <span className="video-watch-link">Watch talk &rsaquo;</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div className="if-modal-backdrop" onClick={() => setActiveVideo(null)} role="dialog" aria-modal="true">
          <div className="if-modal-box" onClick={(e) => e.stopPropagation()}>
            <div className="if-modal-head">
              <div>
                <span className="if-modal-sub">{activeVideo.subtitle}</span>
                <h3>{activeVideo.title}</h3>
              </div>
              <div className="if-modal-actions">
                <a
                  href={`https://youtube.com/watch?v=${activeVideo.id}`}
                  target="_blank"
                  rel="noreferrer"
                  className="if-modal-yt"
                >
                  Open on YouTube &rarr;
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  className="if-modal-close"
                  aria-label="Close video"
                >
                  ✕
                </button>
              </div>
            </div>
            <div className="if-modal-frame">
              <iframe
                src={`https://www.youtube.com/embed/${activeVideo.id}?autoplay=1&rel=0`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
