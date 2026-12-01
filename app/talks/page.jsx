import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import VideoShowcase from "../../components/VideoShowcase";

export const metadata = {
  title: "Talks & Strategy Videos | Iconic Faculty",
  description:
    "Watch TS & AP EAMCET prep, counselling & cutoffs, honest college reviews, TS Inter 2026 new syllabus, and JEE/B.Tech roadmaps for free.",
  alternates: { canonical: "/talks" },
};

export default function TalksPage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="band-white">
          <div className="ed-container">
            <div className="ed-eyebrow-pill">
              <span className="ed-eyebrow-dot" aria-hidden="true" />
              23 Curated YouTube Talks
            </div>
            <h1 className="ed-h1">
              From IPE to B.Tech. <span className="ed-h1-muted">Every stage covered.</span>
            </h1>
            <p className="ed-lead" style={{ marginTop: "20px" }}>
              Filter by EAMCET Prep, Counselling &amp; Cutoffs, College Reviews, IPE &amp; Boards, or JEE &amp; B.Tech — watch any talk right here without distractions.
            </p>
          </div>
        </section>

        <section className="band-gray">
          <VideoShowcase layout="grid" />
        </section>

        <section className="band-white">
          <div className="ed-container">
            <div className="ed-card ed-card--gray" style={{ textAlign: "center", padding: "48px 28px" }}>
              <h2 className="ed-h2">
                Pair these talks with <span className="ed-h2-muted">free chapter PDFs.</span>
              </h2>
              <p className="ed-lead" style={{ margin: "14px auto 0" }}>
                Download formula sheets, timetables, and join our WhatsApp doubt channel in one place.
              </p>
              <div className="ed-hero-cta-row">
                <Link href="/links" className="ed-btn-primary">
                  Open Free PDFs Hub
                </Link>
                <a
                  href="https://www.youtube.com/@TheIconicFaculty"
                  target="_blank"
                  rel="noreferrer"
                  className="ed-link-chevron"
                >
                  Subscribe on YouTube &rsaquo;
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
