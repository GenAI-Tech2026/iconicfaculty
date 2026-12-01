import Link from "next/link";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import BlogsExplorer from "../../components/BlogsExplorer";
import { getPublishedBlogs } from "../../lib/blogs-store";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blogs & Original Exam Guides | Iconic Faculty",
  description:
    "Research-backed TS & AP IPE, EAMCET, JEE, counselling web options, and college review guides written by Iconic Faculty.",
  alternates: { canonical: "/blogs" },
};

export default async function BlogsPage() {
  const blogs = await getPublishedBlogs();

  return (
    <>
      <Navbar />

      <main>
        <section className="band-white" style={{ paddingBottom: "40px" }}>
          <div className="ed-container">
            <div style={{ fontSize: "12.5px", color: "var(--ink-subtle)", marginBottom: "14px", display: "flex", gap: "6px", alignItems: "center" }}>
              <Link href="/" style={{ color: "inherit", textDecoration: "none" }}>Home</Link>
              <span>&rsaquo;</span>
              <span style={{ color: "var(--ink)", fontWeight: 500 }}>Blogs</span>
            </div>

            <div className="ed-eyebrow-pill">
              <span className="ed-eyebrow-dot" aria-hidden="true" />
              EDITORIAL RESEARCH HUB · 2026–27 EXAMS &amp; ADMISSIONS
            </div>

            <h1 className="ed-h1" style={{ maxWidth: "820px" }}>
              Research, Guides &amp; <span className="ed-h1-muted">Honest Exam Strategy</span>
            </h1>

            <p className="ed-lead" style={{ marginTop: "16px", maxWidth: "720px" }}>
              Clear, data-backed articles on TS &amp; AP EAMCET weightage, rank normalization, HLC counselling documents, college cutoffs, and JEE/IPE preparation — 100% free.
            </p>

            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "20px" }}>
              <span className="ed-chip" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#15803d" }} />
                {blogs.length} published {blogs.length === 1 ? "guide" : "guides"}
              </span>
              <span className="ed-chip">Verified TS &amp; AP cutoffs &amp; patterns</span>
              <span className="ed-chip">Direct PDFs &amp; WhatsApp support</span>
            </div>
          </div>
        </section>

        <section className="band-gray">
          <BlogsExplorer blogs={blogs} />
        </section>

        <section className="band-white">
          <div className="ed-container">
            <div className="ed-card ed-card--gray" style={{ textAlign: "center", padding: "44px 28px" }}>
              <h2 className="ed-h2">
                Need formula sheets or <span className="ed-h2-muted">cutoff PDFs?</span>
              </h2>
              <p className="ed-lead" style={{ margin: "14px auto 0" }}>
                Every article connects directly to our downloadable PDFs and official WhatsApp doubt channel.
              </p>
              <div className="ed-hero-cta-row">
                <Link href="/links" className="ed-btn-primary">
                  Open Free PDFs Hub
                </Link>
                <Link href="/talks" className="ed-link-chevron">
                  <span>Watch Strategy Talks</span>
                  <span aria-hidden="true">&rsaquo;</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
