import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroInteractive from "../components/HeroInteractive";
import RankEstimator from "../components/RankEstimator";
import InteractiveTracks from "../components/InteractiveTracks";
import VideoShowcase from "../components/VideoShowcase";
import FaqAccordion from "../components/FaqAccordion";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        {/* Band 1 (#FFFFFF): Editorial Hero + Metrics + Highlights */}
        <HeroInteractive />

        {/* Band 2 (#F5F5F7): Interactive Rank Estimator */}
        <section id="rank-estimator" className="band-gray">
          <div className="ed-container rank-grid">
            <div>
              <h2 className="ed-h2">
                Estimate your rank. <span className="ed-h2-muted">Plan your marks.</span>
              </h2>
              <p className="ed-lead" style={{ marginTop: "16px" }}>
                Slide your expected score out of 160 to preview realistic TS EAMCET or AP EAPCET rank bands and pick the right sprint strategy.
              </p>
              <div style={{ marginTop: "24px", display: "flex", gap: "18px", flexWrap: "wrap" }}>
                <Link href="/talks" className="ed-link-chevron">
                  Watch 50–80 Marks Strategy &rsaquo;
                </Link>
                <Link href="/links" className="ed-link-chevron">
                  Download Formula PDFs &rsaquo;
                </Link>
              </div>
            </div>

            <RankEstimator compact />
          </div>
        </section>

        {/* Band 3 (#FFFFFF): Editorial Interactive Bento */}
        <InteractiveTracks />

        {/* Band 4 (#F5F5F7): Featured Strategy Talks */}
        <section id="featured-videos" className="band-gray">
          <div className="ed-container">
            <div className="ed-section-head">
              <h2 className="ed-h2">
                Watch the talks. <span className="ed-h2-muted">Master the paper.</span>
              </h2>
              <Link href="/talks" className="ed-link-chevron">
                Explore all 23 talks &rsaquo;
              </Link>
            </div>
          </div>

          <VideoShowcase layout="grid" limit={3} />
        </section>

        {/* Band 5 (#FFFFFF): Centered FAQ Accordion */}
        <section id="faq" className="band-white">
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
