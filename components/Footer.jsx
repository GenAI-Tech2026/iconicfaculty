import Link from "next/link";
import PixelIndiaMap from "./PixelIndiaMap";

export default function Footer() {
  return (
    <footer className="ed-footer">
      <div className="ed-container">
        <div className="ed-footer-grid">
          <div className="ed-footer-card">
            <div>
              <div className="ed-footer-label">Mission</div>
              <h2 className="ed-footer-title">
                Education is a right. <span>Not a business.</span>
              </h2>
            </div>
            <div style={{ marginTop: "24px", fontSize: "14px", color: "var(--ink-muted)" }}>
              <a
                href="mailto:contact@iconicfaculty.com"
                style={{ color: "var(--accent-link)", textDecoration: "none", fontWeight: 500 }}
              >
                contact@iconicfaculty.com
              </a>
            </div>
          </div>

          <div className="ed-footer-card">
            <div className="ed-footer-label">Based out of Hyderabad, Telangana</div>
            <PixelIndiaMap />
          </div>

          <div className="ed-footer-card">
            <div>
              <div className="ed-footer-label">Directory</div>
              <ul className="ed-footer-links">
                <li><Link href="/">Overview</Link></li>
                <li><Link href="/talks">Strategy Talks</Link></li>
                <li><Link href="/blogs">Blogs</Link></li>
                <li><Link href="/about">About &amp; FAQ</Link></li>
                <li><Link href="/links">Free PDFs &amp; Links</Link></li>
                <li><Link href="/privacy-policy">Privacy Policy</Link></li>
              </ul>
            </div>
            <div style={{ marginTop: "20px" }}>
              <a
                href="https://www.youtube.com/@TheIconicFaculty"
                target="_blank"
                rel="noreferrer"
                className="ed-link-chevron"
              >
                <span>Watch on YouTube</span>
                <span aria-hidden="true">&rsaquo;</span>
              </a>
            </div>
          </div>
        </div>

        <div className="ed-footer-bottom">
          <div>&copy; 2026 Iconic Faculty. Free for TS &amp; AP Intermediate Students.</div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <a href="https://www.instagram.com/the_iconic_faculty" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.youtube.com/@TheIconicFaculty" target="_blank" rel="noreferrer">YouTube</a>
            <a href="https://wa.me/917780218068" target="_blank" rel="noreferrer">WhatsApp</a>
            <Link href="/privacy-policy">Privacy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
