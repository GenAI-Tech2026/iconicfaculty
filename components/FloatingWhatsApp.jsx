"use client";
import { useEffect, useState } from "react";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 180);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href="https://wa.me/917780218068"
      target="_blank"
      rel="noreferrer"
      className={`wa-float ${visible ? "is-visible" : ""}`}
      aria-label="Chat on WhatsApp for free EAMCET & IPE notes"
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.48 2 12c0 1.85.5 3.6 1.36 5.1L2 22l4.96-1.3A10 10 0 1 0 12 2zm5.19 13.86c-.22.62-1.3 1.2-1.79 1.27-.46.07-.85.1-1.3-.07-.28-.11-.64-.27-1.1-.47-1.93-.83-3.19-2.72-3.29-2.85-.09-.13-.73-1.07-.73-2.04 0-.97.47-1.44.65-1.64.18-.2.38-.25.5-.25h.37c.12 0 .28-.05.44.37l.7 1.7c.05.11.08.24.02.38-.07.14-.1.22-.2.35-.1.12-.2.27-.3.37-.1.09-.2.19-.08.38.11.19.51.88 1.09 1.42.75.69 1.38.9 1.58 1 .2.1.31.08.43-.05.12-.14.5-.6.63-.81.14-.2.27-.17.46-.1.18.07 1.18.58 1.38.69.2.1.33.15.38.23.05.09.05.47-.17 1.09z" />
      </svg>
      <span>Free Notes on WhatsApp</span>
    </a>
  );
}
