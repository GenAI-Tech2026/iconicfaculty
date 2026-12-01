import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import FaqAccordion from "../../components/FaqAccordion";

export const metadata = {
  title: "About & FAQ | Iconic Faculty",
  description:
    "Why Iconic Faculty exists: 15+ years of Intermediate, EAMCET, JEE, and TS/AP college counselling guidance shared 100% free.",
  alternates: { canonical: "/about" },
};

const STUDENT_VOICES = [
  {
    quote: "The 40-60-60 exam-hall time strategy and high-weightage Maths/Physics chapters helped me push past 95 marks without panic.",
    name: "Karthik R.",
    meta: "TS EAMCET Aspirant · Hyderabad",
  },
  {
    quote: "The 3-layer web options guide and HLC document checklist saved our family from costly counselling mistakes.",
    name: "Divya S.",
    meta: "B.Tech 1st Year · Warangal",
  },
  {
    quote: "Honest college reviews with real cutoffs, fees, and placement data — zero paid batch hype or fake promises.",
    name: "Sai Teja M.",
    meta: "AP EAPCET · Vijayawada",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Are Iconic Faculty lectures, counselling guides, and PDFs 100% free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Every IPE/EAMCET strategy talk, counselling web-options guide, college review, and downloadable PDF on Iconic Faculty is completely free with zero paid batches or hidden fees.",
      },
    },
    {
      "@type": "Question",
      name: "Which exams, boards, and stages do you cover?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We guide Telangana and Andhra Pradesh students across TS/AP Intermediate (including the TS Inter 2026 new syllabus & ABL pattern), TS EAMCET / AP EAPCET, JEE Mains, TS & AP counselling cutoffs, and B.Tech career roadmaps.",
      },
    },
    {
      "@type": "Question",
      name: "Do you help with TS & AP EAMCET counselling and college reviews?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We break down certificate verification documents, 3-layer web options strategy, TAFRC fee-reimbursement rules, and honest placement & cutoff reviews for top TS & AP colleges.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I download chapter notes and cheat sheets?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "All active formula sheets, high-weightage chapter lists, and official channel links are organized in our Links and PDFs Hub at iconicfaculty.com/links.",
      },
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Navbar />

      <main>
        <section className="band-white">
          <div className="ed-container">
            <div className="ed-eyebrow-pill">
              <span className="ed-eyebrow-dot" aria-hidden="true" />
              About Iconic Faculty
            </div>
            <h1 className="ed-h1">
              The truth about <span className="ed-h1-muted">college hype.</span>
            </h1>
            <p className="ed-lead" style={{ marginTop: "20px" }}>
              15+ years of Intermediate &amp; EAMCET teaching experience shared openly — no paid batches, no pressure, just honest strategy.
            </p>
          </div>
        </section>

        <section className="band-gray">
          <div className="ed-container about-grid">
            <div>
              <h2 className="ed-h2">
                Why we teach <span className="ed-h2-muted">for free.</span>
              </h2>
              <p className="ed-lead" style={{ marginTop: "18px" }}>
                For over a decade and a half, Intermediate students and parents in Telangana and Andhra Pradesh have been pressured by commercial college marketing and overpriced crash batches.
              </p>
              <p className="ed-lead" style={{ marginTop: "14px" }}>
                <strong>Iconic Faculty exists to change that.</strong> We share practical EAMCET score strategies, IPE revision guidance, and formula PDFs completely free.
              </p>
              <div className="ed-hero-cta-row" style={{ justifyContent: "flex-start" }}>
                <Link href="/talks" className="ed-btn-primary">
                  Explore Strategy Talks
                </Link>
                <Link href="/links" className="ed-link-chevron">
                  Free PDFs &amp; Links &rsaquo;
                </Link>
              </div>
            </div>

            <div style={{ display: "grid", gap: "18px" }}>
              <div style={{ borderRadius: "20px", overflow: "hidden", border: "1px solid var(--line)", background: "#fff" }}>
                <img
                  src="/images/about-mentorship.jpg"
                  alt="Iconic Faculty counselling desk with cutoff charts and study notebook"
                  style={{ width: "100%", height: "200px", objectFit: "cover", display: "block" }}
                />
              </div>
              <div className="ed-card tabular-nums" style={{ display: "grid", gap: "18px" }}>
                <div style={{ paddingBottom: "14px", borderBottom: "1px solid var(--line)" }}>
                  <strong style={{ fontSize: "30px", fontWeight: 600 }}>15+ Years</strong>
                  <div style={{ fontSize: "13px", color: "var(--ink-muted)" }}>Intermediate &amp; EAMCET Teaching</div>
                </div>
                <div style={{ paddingBottom: "14px", borderBottom: "1px solid var(--line)" }}>
                  <strong style={{ fontSize: "30px", fontWeight: 600, color: "var(--accent)" }}>₹0</strong>
                  <div style={{ fontSize: "13px", color: "var(--ink-muted)" }}>Zero Paid Batches — Always Free</div>
                </div>
                <div>
                  <strong style={{ fontSize: "30px", fontWeight: 600 }}>TS &amp; AP</strong>
                  <div style={{ fontSize: "13px", color: "var(--ink-muted)" }}>IPE + EAMCET / EAPCET Focus</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="band-white">
          <div className="ed-container">
            <h2 className="ed-h2" style={{ marginBottom: "32px" }}>
              Student perspectives. <span className="ed-h2-muted">Real feedback.</span>
            </h2>
            <div className="voices-grid">
              {STUDENT_VOICES.map((v) => (
                <div key={v.name} className="ed-card ed-card--gray" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "20px" }}>
                  <p style={{ fontSize: "15px", color: "var(--ink)", lineHeight: 1.6 }}>&ldquo;{v.quote}&rdquo;</p>
                  <div style={{ paddingTop: "12px", borderTop: "1px solid var(--line)" }}>
                    <strong style={{ display: "block", fontSize: "14px" }}>{v.name}</strong>
                    <span style={{ fontSize: "12px", color: "var(--ink-muted)" }}>{v.meta}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="band-gray">
          <div className="ed-container">
            <div className="faq-wrap">
              <h2 className="ed-h2" style={{ marginBottom: "28px", textAlign: "center" }}>
                Questions, <span className="ed-h2-muted">answered.</span>
              </h2>
              <FaqAccordion />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
