"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

const HERO_ROTATING_LINES = [
  "Explained honestly.",
  "Decoded for free.",
  "Without coaching hype.",
  "With real cutoffs.",
];

const HIGHLIGHTS = [
  {
    key: "EAMCET & Cheat Codes",
    title: "5-day to 40-day sprint plans & smart exam-hall tricks.",
    desc: "Structured Maths (60+), Physics (30+), and Chemistry (30+) roadmaps paired with option-elimination and PYQ pattern recognition.",
    ctaLabel: "Watch EAMCET Talks ›",
    ctaHref: "/talks?cat=EAMCET+Prep",
    statLabel: "NO NEGATIVE MARKING",
    statVal: "160 / 160",
    statDesc: "Use 40-60-60 round strategy and smart elimination to maximize every mark.",
  },
  {
    key: "Counselling & Cutoffs",
    title: "5-step TG & AP EAPCET counselling, web options & fee clarity.",
    desc: "Step-by-step HLC slot booking, 3-layer web options (Dream, Target, Safe), OC/BC/SC/ST cutoffs, and honest college reviews.",
    ctaLabel: "Explore Counselling Talks ›",
    ctaHref: "/talks?cat=Counselling+%26+Cutoffs",
    statLabel: "15+ YRS EXPERIENCE",
    statVal: "Top 15 TS · 13 AP",
    statDesc: "District-wise college lists, placement data, and fee-reimbursement rules.",
  },
  {
    key: "IPE & JEE 2027",
    title: "TS Inter 2026 new pattern, 75/75 Maths & JEE 99%ile roadmap.",
    desc: "Updated 15+15 practicals split, ABL internal marks, 1st & 2nd year IPE gunshot questions, and month-by-month JEE prep.",
    ctaLabel: "Open Free PDFs Hub ›",
    ctaHref: "/links",
    statLabel: "ALWAYS FREE",
    statVal: "₹0 Cost",
    statDesc: "Formula sheets, cutoffs, and board blueprints — zero paid batches.",
  },
];

const METRICS = [
  { val: "15+", label: "Yrs Teaching & Counselling", accent: false },
  { val: "45+", label: "Free Strategy Videos", accent: false },
  { val: "TS & AP", label: "IPE · EAMCET · JEE", accent: false },
  { val: "₹0", label: "Zero Paid Batches", accent: true },
];

export default function HeroInteractive() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [wordIdx, setWordIdx] = useState(0);
  const current = HIGHLIGHTS[activeIdx];

  useEffect(() => {
    const id = setInterval(() => {
      setWordIdx((i) => (i + 1) % HERO_ROTATING_LINES.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="ed-hero">
      <div className="ed-container">
        <div className="ed-hero-center">
          <div className="ed-eyebrow-pill">
            <span className="ed-eyebrow-dot" aria-hidden="true" />
            15+ Years Experience · TS &amp; AP Inter, EAMCET &amp; Counselling
          </div>

          <h1 className="ed-h1">
            Exams, Ranks &amp; Colleges.{" "}
            <span className="ed-h1-rotator" aria-live="polite">
              <span key={HERO_ROTATING_LINES[wordIdx]} className="ed-h1-muted ed-h1-word">
                {HERO_ROTATING_LINES[wordIdx]}
              </span>
            </span>
          </h1>

          <p className="ed-lead" style={{ marginTop: "20px" }}>
            Practical <strong>IPE &amp; EAMCET prep</strong>, normalization-aware rank analysis, district-wise college reviews, and <strong>step-by-step counselling guidance</strong> — 100% free on YouTube &amp; WhatsApp.
          </p>

          <div className="ed-hero-cta-row">
            <Link href="/talks" className="ed-btn-primary">
              Explore Strategy Talks
            </Link>
            <Link href="/blogs" className="ed-link-chevron">
              <span>Read Exam Guides</span>
              <span aria-hidden="true">&rsaquo;</span>
            </Link>
          </div>

          <div className="ed-metrics-strip">
            {METRICS.map((m) => (
              <div key={m.label} className="ed-metric-box tabular-nums">
                <strong className={m.accent ? "accent" : ""}>{m.val}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>

          <div className="ed-quick-jump">
            <a href="#rank-estimator" className="ed-jump-pill">Marks vs. Rank</a>
            <a href="#toolkit" className="ed-jump-pill">Do-or-Die Chapters</a>
            <a href="#toolkit" className="ed-jump-pill">Counselling Docs</a>
            <a href="#featured-videos" className="ed-jump-pill">College Reviews &amp; Talks</a>
          </div>

          <div className="ed-highlights-card" key={current.key}>
            <div className="ed-highlights-copy">
              <div className="ed-highlights-tabs" role="tablist" aria-label="Channel focus areas">
                {HIGHLIGHTS.map((h, i) => (
                  <button
                    key={h.key}
                    type="button"
                    role="tab"
                    aria-selected={activeIdx === i}
                    className={`ed-seg-btn ${activeIdx === i ? "active" : ""}`}
                    onClick={() => setActiveIdx(i)}
                  >
                    {h.key}
                  </button>
                ))}
              </div>
              <h3>{current.title}</h3>
              <p>{current.desc}</p>
              <Link href={current.ctaHref} className="ed-link-chevron">
                {current.ctaLabel}
              </Link>
            </div>

            <div className="ed-inset-card tabular-nums">
              <span className="ed-inset-label">{current.statLabel}</span>
              <div className="ed-inset-stat">{current.statVal}</div>
              <p className="ed-inset-desc">{current.statDesc}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
