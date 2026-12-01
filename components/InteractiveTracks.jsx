"use client";
import { useState } from "react";
import Link from "next/link";

const SUBJECTS = {
  Maths: {
    image: "/images/exam-toolkit.jpg",
    imageAlt: "Maths coordinate curves and high-weightage formula cards",
    chapters: [
      "Matrices & Cramer's Rule (3–4M)",
      "Calculus & Def. Integrals (14M)",
      "Vectors & 3D (4–5M)",
      "Circles & Straight Lines",
    ],
    hack: "Substitute boundary values and check unit digits. Never spend more than 3 minutes on one Maths question — aim for 80Q in 90 minutes.",
  },
  Physics: {
    image: "/images/physics-toolkit.jpg",
    imageAlt: "Physics wave, circuit loop, and prism diagram cards",
    chapters: [
      "Current Electricity & Kirchhoff",
      "Atoms, Nuclei & Logic Gates (3–4M)",
      "Laws of Motion & Work-Energy (4–5M)",
      "Thermodynamics & Carnot",
    ],
    hack: "First Year Physics contributes ~22–25 marks and is much easier to score. Keep a 1-page formula sheet per chapter.",
  },
  Chemistry: {
    image: "/images/chemistry-toolkit.jpg",
    imageAlt: "Chemistry benzene ring, orbital, and molecular diagram cards",
    chapters: [
      "Chemical Bonding & VSEPR",
      "Atomic Structure & Solutions",
      "Named Organic Reactions",
      "p/d/f-Block & Environmental (2Q)",
    ],
    hack: "Start the exam with Chemistry (30–35 minutes) to lock 25–30 fast marks and save full time for Maths.",
  },
};

const CHECKLISTS = {
  "Counselling Docs": [
    "EAMCET Rank Card + Hall Ticket + Aadhaar",
    "Inter Full Memo (1st + 2nd Yr combined) & SSC Memo",
    "6th to Inter Study Certificates + Original TC",
    "2026 Income, Caste / EWS & Seat Allotment Order",
  ],
  "Exam Hall": [
    "Hall Ticket (clear photo) + Original Photo ID",
    "2–3 recent passport photos + ballpoint pens",
    "Visit center a day before · arrive 30–60 mins early",
    "Attempt all 160 questions (zero negative marking)",
  ],
};

const DOUBT_TOPICS = [
  "Hi Sir, please share EAMCET cutoff & college PDFs",
  "Hi Sir, I need help choosing Web Options for my rank",
  "Hi Sir, please share IPE / EAMCET formula sheets",
];

export default function InteractiveTracks() {
  const [subject, setSubject] = useState("Maths");
  const [listMode, setListMode] = useState("Counselling Docs");
  const [checked, setChecked] = useState({
    "Counselling Docs": [0],
    "Exam Hall": [0],
  });
  const [doubtIdx, setDoubtIdx] = useState(0);

  const activeItems = CHECKLISTS[listMode];
  const activeChecked = checked[listMode] || [];

  const toggleCheck = (idx) => {
    setChecked((prev) => {
      const cur = prev[listMode] || [];
      return {
        ...prev,
        [listMode]: cur.includes(idx) ? cur.filter((i) => i !== idx) : [...cur, idx],
      };
    });
  };

  const activeSub = SUBJECTS[subject];
  const waUrl = `https://wa.me/917780218068?text=${encodeURIComponent(DOUBT_TOPICS[doubtIdx])}`;

  return (
    <section id="toolkit" className="band-white">
      <div className="ed-container">
        <div className="ed-section-head">
          <div>
            <h2 className="ed-h2">
              Built for exam day &amp; counselling.{" "}
              <span className="ed-h2-muted">Not coaching hype.</span>
            </h2>
          </div>
          <Link href="/links" className="ed-link-chevron">
            All Free PDFs &rsaquo;
          </Link>
        </div>

        <div className="ed-bento-grid">
          {/* Wide Tile: Do-or-Die Chapter Focus */}
          <div className="ed-card ed-card--gray ed-bento-wide">
            <div className="ed-card-head">
              <span className="rank-pill" style={{ background: "#fff" }}>Do-or-Die Chapters</span>
              <div className="rank-stream-switch" style={{ background: "#fff" }} role="tablist" aria-label="Select subject">
                {Object.keys(SUBJECTS).map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    role="tab"
                    aria-selected={subject === sub}
                    className={subject === sub ? "active" : ""}
                    onClick={() => setSubject(sub)}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>

            <h3 className="ed-card-title">{subject} high-weightage focus</h3>
            <div style={{ borderRadius: "16px", overflow: "hidden", border: "1px solid var(--line)", margin: "12px 0 16px", background: "#fff" }}>
              <img
                src={activeSub.image}
                alt={activeSub.imageAlt}
                style={{ width: "100%", height: "132px", objectFit: "cover", display: "block" }}
              />
            </div>
            <div className="ed-chip-row">
              {activeSub.chapters.map((ch) => (
                <span key={ch} className="ed-chip">
                  {ch}
                </span>
              ))}
            </div>
            <div className="ed-tip-note">
              <strong>Faculty tip:</strong> {activeSub.hack}
            </div>
            <div style={{ display: "flex", gap: "20px", marginTop: "18px", flexWrap: "wrap" }}>
              <Link href="/links" className="ed-link-chevron">
                <span>{`Download ${subject} PDFs`}</span>
                <span aria-hidden="true">&rsaquo;</span>
              </Link>
              <Link href="/talks?cat=EAMCET+Prep" className="ed-link-chevron">
                <span>{`Watch ${subject} Talks`}</span>
                <span aria-hidden="true">&rsaquo;</span>
              </Link>
            </div>
          </div>

          {/* Tile 2: Counselling Docs & Exam-Hall Checklist */}
          <div className="ed-card ed-card--gray">
            <div className="ed-card-head">
              <div className="rank-stream-switch" style={{ background: "#fff" }} role="tablist" aria-label="Checklist type">
                {Object.keys(CHECKLISTS).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    role="tab"
                    aria-selected={listMode === mode}
                    className={listMode === mode ? "active" : ""}
                    onClick={() => setListMode(mode)}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <span className="tabular-nums" style={{ fontSize: "12px", fontWeight: 600, color: "#15803d" }}>
                {activeChecked.length}/{activeItems.length} Ready
              </span>
            </div>
            <div className="ed-checklist">
              {activeItems.map((item, idx) => {
                const isDone = activeChecked.includes(idx);
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => toggleCheck(idx)}
                    className={`ed-check-btn ${isDone ? "done" : ""}`}
                    aria-pressed={isDone}
                  >
                    <span className="ed-check-box">{isDone ? "✓" : ""}</span>
                    <span>{item}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tile 3: Direct WhatsApp Question Builder */}
          <div className="ed-card ed-card--gray" style={{ display: "flex", flexDirection: "column" }}>
            <div className="ed-card-head">
              <span className="rank-pill" style={{ background: "#fff" }}>Direct WhatsApp Desk</span>
            </div>
            <h3 className="ed-card-title">Ask about ranks, options or PDFs</h3>
            <div className="ed-checklist" style={{ marginBottom: "18px" }}>
              {DOUBT_TOPICS.map((msg, i) => (
                <button
                  key={msg}
                  type="button"
                  onClick={() => setDoubtIdx(i)}
                  className={`ed-doubt-pill ${doubtIdx === i ? "active" : ""}`}
                >
                  {msg.replace("Hi Sir, ", "")}
                </button>
              ))}
            </div>
            <a href={waUrl} target="_blank" rel="noreferrer" className="ed-btn-primary" style={{ marginTop: "auto", alignSelf: "flex-start" }}>
              Message on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
