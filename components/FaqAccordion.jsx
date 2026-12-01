"use client";
import { useState } from "react";

const FAQS = [
  {
    q: "Are Iconic Faculty lectures, counselling guides, and PDFs 100% free?",
    a: "Yes. Every IPE/EAMCET strategy talk, counselling web-options guide, college review, and downloadable PDF on Iconic Faculty is completely free with zero paid batches or hidden fees.",
  },
  {
    q: "Which exams, boards, and stages do you cover?",
    a: "We guide Telangana & Andhra Pradesh students across TS/AP Intermediate (including the TS Inter 2026 new syllabus & ABL pattern), TS EAMCET / AP EAPCET, JEE Mains, TS & AP counselling cutoffs, and B.Tech career roadmaps.",
  },
  {
    q: "Do you help with TS & AP EAMCET counselling and college reviews?",
    a: "Yes. We break down certificate verification documents, 3-layer web options strategy, TAFRC fee-reimbursement rules, and honest placement & cutoff reviews for top TS & AP colleges.",
  },
  {
    q: "Where can I download chapter notes and cheat sheets?",
    a: "All active formula sheets, high-weightage chapter lists, and official channel links are organized in our Links & PDFs Hub (/links).",
  },
  {
    q: "How can students ask doubts or request a college review?",
    a: "You can message us directly via our official WhatsApp channel or comment on any YouTube video — our upcoming talks and college reviews prioritize real student questions.",
  },
];

export default function FaqAccordion() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <div className="faq-list">
      {FAQS.map((item, i) => {
        const isOpen = openIdx === i;
        return (
          <div key={item.q} className={`faq-item glass-panel ${isOpen ? "open" : ""}`}>
            <button
              type="button"
              className="faq-trigger"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? -1 : i)}
            >
              <span>{item.q}</span>
              <span className="faq-plus">{isOpen ? "−" : "+"}</span>
            </button>
            {isOpen && <p className="faq-answer">{item.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
