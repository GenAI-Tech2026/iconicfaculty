import { Outfit, Playfair_Display } from "next/font/google";
import FloatingWhatsApp from "../components/FloatingWhatsApp";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "600", "800", "900"],
  variable: "--font-outfit",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://iconicfaculty.com"),
  title: "Iconic Faculty | Free TS & AP Inter, EAMCET Strategy & Notes",
  description:
    "100% free Intermediate (MPC & BiPC) and TS/AP EAMCET preparation from Hyderabad. Exam strategies, cheat codes, chapter notes, and honest guidance with zero paid batches.",
  keywords: [
    "Iconic Faculty",
    "TS EAMCET 2026",
    "AP EAPCET 2026",
    "Intermediate MPC BiPC",
    "Free EAMCET strategy",
    "IPE important questions",
    "Hyderabad free coaching",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://iconicfaculty.com/",
    siteName: "Iconic Faculty",
    locale: "en_IN",
    title: "Iconic Faculty — Free TS & AP Inter & EAMCET Resources",
    description:
      "Education is a right, not a business. Free TS/AP EAMCET strategies, cheat codes, and downloadable study PDFs for Intermediate students.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Iconic Faculty — Free Education for Intermediate Students",
    description:
      "Free TS & AP Inter, EAMCET cheat codes, rank predictors, and study PDFs from Hyderabad.",
  },
  icons: {
    icon: "/iconicfaculty.ico",
  },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://iconicfaculty.com/#organization",
      name: "Iconic Faculty",
      url: "https://iconicfaculty.com",
      email: "contact@iconicfaculty.com",
      slogan: "Education is a right, not a business.",
      description:
        "Free educational videos, EAMCET strategies, and study PDFs for Intermediate students in Telangana and Andhra Pradesh.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Hyderabad",
        addressRegion: "Telangana",
        addressCountry: "IN",
      },
      sameAs: [
        "https://www.youtube.com/@TheIconicFaculty",
        "https://www.instagram.com/the_iconic_faculty",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://iconicfaculty.com/#website",
      url: "https://iconicfaculty.com",
      name: "Iconic Faculty",
      inLanguage: "en-IN",
      publisher: { "@id": "https://iconicfaculty.com/#organization" },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>
        <div className="background-overlay"></div>
        <div className="animated-bg"></div>
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
