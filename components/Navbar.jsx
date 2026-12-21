"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/talks", label: "Strategy Talks" },
  { href: "/blogs", label: "Blogs" },
  { href: "/about", label: "About & FAQ" },
  { href: "/links", label: "Free PDFs" },
];

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    if (code) {
      const next = params.get("next") || "/admin";
      window.location.replace(
        `/auth/callback?code=${encodeURIComponent(code)}&next=${encodeURIComponent(next)}`,
      );
    }
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return (
    <header className={`ed-header ${scrolled ? "is-scrolled" : ""}`}>
      <div className="ed-header-inner">
        <Link href="/" className="ed-brand" onClick={() => setMenuOpen(false)}>
          <img src="/iconicfaculty.ico" alt="Iconic Faculty" className="ed-brand-logo" />
          <span>Iconic Faculty</span>
        </Link>

        <nav className="ed-nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`ed-nav-link ${isActive ? "active" : ""}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="ed-header-actions">
          <Link href="/links" className="ed-pill-outline">
            All Links
          </Link>
          <a
            href="https://wa.me/917780218068"
            target="_blank"
            rel="noreferrer"
            className="ed-pill-accent"
          >
            Join WhatsApp
          </a>
          <button
            type="button"
            className="ed-burger"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="ed-mobile-drawer">
          {NAV_ITEMS.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`ed-mobile-link ${isActive ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      )}

      <div className="ed-scroll-line" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
    </header>
  );
}
