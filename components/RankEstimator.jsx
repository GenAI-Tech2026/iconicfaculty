"use client";
import { useState } from "react";
import Link from "next/link";

const BANDS_BY_EXAM = {
  "TS EAMCET": [
    { min: 100, rank: "Under 500", tier: "JNTUH · OU CSE Target", color: "#15803d" },
    { min: 90, rank: "500 – 2,000", tier: "CBIT · VNR · Vasavi CSE", color: "#15803d" },
    { min: 80, rank: "2,000 – 4,000", tier: "GRIET · KMIT · Gokaraju CSE", color: "#8F111E" },
    { min: 70, rank: "4,000 – 8,000", tier: "CVR · MGIT · MVSR · SNIST", color: "#8F111E" },
    { min: 55, rank: "8,000 – 20,000", tier: "Vardhaman · BVRIT · CMR", color: "#b45309" },
    { min: 0, rank: "20,000+", tier: "Focus on 60+ Marks Sprint & Safe Web Options", color: "#b91c1c" },
  ],
  "AP EAPCET": [
    { min: 100, rank: "Under 500", tier: "AU · JNTUK CSE Target", color: "#15803d" },
    { min: 90, rank: "500 – 2,000", tier: "SVU · GVPCE · VR Siddhartha", color: "#15803d" },
    { min: 80, rank: "2,000 – 4,000", tier: "RVR&JC · ANITS · GVPCE", color: "#8F111E" },
    { min: 70, rank: "4,000 – 8,000", tier: "SRKR · Vishnu · Pragati", color: "#8F111E" },
    { min: 55, rank: "8,000 – 20,000", tier: "LBRCE · GMRIT · Aditya", color: "#b45309" },
    { min: 0, rank: "20,000+", tier: "Focus on 60+ Marks Sprint & 3-Layer Options", color: "#b91c1c" },
  ],
};

export default function RankEstimator({ compact = false }) {
  const [stream, setStream] = useState("TS EAMCET");
  const [marks, setMarks] = useState(82);

  const bands = BANDS_BY_EXAM[stream] || BANDS_BY_EXAM["TS EAMCET"];
  const band = bands.find((b) => marks >= b.min) ?? bands[bands.length - 1];
  const pct = Math.round((marks / 160) * 100);

  // Target split matching Iconic Faculty's subject strategy (Maths 80, Phy 40, Chem 40)
  const mathsTarget = Math.min(80, Math.round(marks * 0.45));
  const phyTarget = Math.min(40, Math.round(marks * 0.25));
  const chemTarget = Math.min(40, Math.max(0, marks - mathsTarget - phyTarget));

  return (
    <div className={`rank-card ${compact ? "rank-card--hero" : ""}`}>
      <div className="rank-card-top">
        <span className="rank-pill">{stream} · NORMALIZATION ±5 MARKS</span>
        <div className="rank-stream-switch" role="group" aria-label="Select exam">
          {["TS EAMCET", "AP EAPCET"].map((s) => (
            <button
              key={s}
              type="button"
              className={stream === s ? "active" : ""}
              onClick={() => setStream(s)}
            >
              {s.split(" ")[0]}
            </button>
          ))}
        </div>
      </div>

      <h3 className="rank-card-title">Marks vs. Expected Rank Estimator</h3>

      <div className="rank-slider-row">
        <div className="rank-marks-readout tabular-nums">
          <strong>{marks}</strong>
          <span>
            / 160 raw marks ({pct}% · normalized {Math.max(0, marks - 5)}–{Math.min(160, marks + 5)})
          </span>
        </div>
        <input
          type="range"
          min={35}
          max={145}
          value={marks}
          onChange={(e) => setMarks(Number(e.target.value))}
          aria-label="Expected EAMCET marks out of 160"
          className="rank-slider"
        />
      </div>

      <div className="rank-split-grid tabular-nums">
        <div className="rank-split-item">
          <span>Maths Target</span>
          <strong>{mathsTarget} / 80</strong>
        </div>
        <div className="rank-split-item">
          <span>Physics Target</span>
          <strong>{phyTarget} / 40</strong>
        </div>
        <div className="rank-split-item">
          <span>Chem Target</span>
          <strong>{chemTarget} / 40</strong>
        </div>
      </div>

      <div className="rank-result-box">
        <div>
          <small>Estimated Rank Band (OC Reference)</small>
          <div className="rank-result-val tabular-nums" style={{ color: band.color }}>
            {band.rank}
          </div>
        </div>
        <Link
          href={band.min === 0 ? "/talks?cat=EAMCET+Prep" : "/talks?cat=Counselling+%26+Cutoffs"}
          className="rank-tier-tag"
          style={{ textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "4px" }}
          title="Watch matching strategy talks"
        >
          <span>{band.tier}</span>
          <span aria-hidden="true">&rsaquo;</span>
        </Link>
      </div>

      {!compact && (
        <div className="rank-footer-links">
          <Link href="/talks" className="rank-link">
            Watch Rank vs. College Talks &rarr;
          </Link>
          <Link href="/links" className="rank-link">
            Get Cutoff PDFs &rarr;
          </Link>
        </div>
      )}
    </div>
  );
}
