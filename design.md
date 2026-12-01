# Iconic Faculty (`iconicfaculty`) — Complete Design & Technical Documentation

> **Domain:** `https://iconicfaculty.com`  
> **Tagline:** *"Education is a right, not a business."*  
> **Primary Purpose:** Free educational resource platform for Intermediate (MPC & BiPC) students in Telangana and Andhra Pradesh, featuring a dark crimson glassmorphic landing page, 60fps interactive particle hero, Telangana/Hyderabad dot-matrix map, public Link & PDF Hub (`/links`), and protected Admin Studio (`/admin`).

---

## 1. Brand Identity, Logos & Official Channels

### Logos & Visual Assets
| Asset | Path / Component | Details & Usage |
| :--- | :--- | :--- |
| **Primary Logo** | `public/iconicfaculty.ico` | Used as favicon (`app/layout.jsx`), navbar brand logo (`components/Navbar.jsx`), and clickable `/links` hub avatar (`app/links/LinksBoard.jsx` → `/`). |
| **Animated Background Texture** | `public/hero_bg.png` | Fixed full-viewport layer (`.animated-bg`, `opacity: 0.3`, `z-index: -3`, `background-size: cover`). |
| **IF Monogram Badge** | `app/links/LinksBoard.jsx` | Circular `IF` badge on `/links` wrapped in `<Link href="/">` so clicking navigates back to the home page. |

### Official Channels & Contact
- **YouTube:** `https://www.youtube.com/@TheIconicFaculty`
- **Instagram:** `https://www.instagram.com/the_iconic_faculty`
- **WhatsApp:** `https://wa.me/917780218068`
- **Email:** `contact@iconicfaculty.com`

---

## 2. Typography & Font System

Configured in `app/layout.jsx` via `next/font/google` (`display: "swap"`):

| Role | Google Font | Weights | CSS Variable | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Body & UI** | `Outfit` | `300, 400, 600, 800, 900` | `--font-outfit` | `body` (`line-height: 1.6`), pill navbar links (`font-weight: 700`, `0.8rem`, `letter-spacing: 2px`), buttons, bento labels, particle canvas font (`900`) |
| **Display Headings** | `Playfair Display` | `600, 700, 800` | `--font-playfair` | `h1`, `h2`, `h3` (`line-height: 1.2`), editorial section titles, bento main headline |

### Text Highlight Effect (`.highlight`)
- Uses `color: var(--accent)` (`#E63946`) with an angled `::after` underline (`height: 8px`, `bottom: 5px`, `background: rgba(230, 57, 70, 0.3)`, `transform: skew(-15deg)`).

---

## 3. Color Palette, Accents & Design Tokens

Defined in `:root` inside `app/globals.css` (**Editorial Light System** — alternating `#FFFFFF` & `#F5F5F7` bands):

| Token | Value | Purpose |
| :--- | :--- | :--- |
| `--bg-white` | `#FFFFFF` | Primary clean canvas & elevated cards on gray bands |
| `--bg-gray` | `#F5F5F7` | Secondary surface, alternating bands, bento cards on white |
| `--bg-tint` | `#FDF2F3` | Soft maroon tint |
| `--accent` / `--primary` | `#8F111E` | Signature deep maroon primary buttons, active states & scroll progress |
| `--accent-hover` | `#700B15` | Hover maroon |
| `--accent-link` | `#9E1422` | Inline chevron links (`›`) |
| `--ink` / `--text-main` | `#1D1D1F` | Primary ink & first half of split-tone headings |
| `--ink-muted` / `--text-muted` | `#6E6E73` | Secondary copy & muted half of split-tone headings |
| `--ink-subtle` | `#86868B` | Tertiary labels & footer metadata |
| `--line` / `--line-solid` | `rgba(210, 210, 215, 0.72)` / `#D2D2D7` | Hairline dividers & outlined pills |

### Chrome & Signature Patterns
  - **48px Sticky Frosted Header (`components/Navbar.jsx`)**: `height: 48px`, `rgba(255, 255, 255, 0.82)` + `backdrop-filter: blur(20px) saturate(180%)`, `public/iconicfaculty.ico` logo, compact `12px` links (`Overview`, `Strategy Talks`, `Free PDFs`, `About & FAQ`), `All Links` & `Join WhatsApp` pills, and a `2px` maroon scroll-progress line along the bottom edge.
  - **Floating WhatsApp Widget (`components/FloatingWhatsApp.jsx`)**: Fixed bottom-right (`#15803d`) quick CTA `"Free Notes on WhatsApp"` linking to `https://wa.me/917780218068`.
  - **Split-Tone Headlines & Tabular Numbers**: `.ed-h1` (`40px–68px`) and `.ed-h2` (`30px–44px`) pair `#1D1D1F` with `#6E6E73` halves; all scores and ranks use `font-variant-numeric: tabular-nums`.

---

## 4. Multi-Page Architecture (`Navbar.jsx`, `Footer.jsx`, `/`, `/about`, `/talks`, `/links`)

All public pages are **Server Components** sharing `components/Navbar.jsx`, `components/Footer.jsx` (`#F5F5F7` footer with `PixelIndiaMap`), and `components/FloatingWhatsApp.jsx`.

1. **Home (`/` — `app/page.jsx`)**:
   - **Band 1 (`#FFFFFF` — `components/HeroInteractive.jsx`)**: Centered editorial hero (`TS & AP · IPE · EAMCET · Counselling · JEE` pill, split-tone H1 *"TS & AP EAMCET. Explained with complete clarity."*, primary maroon pill + inline chevron links, 4-metric strip `15+` / `45+` / `TS & AP` / `₹0`, and embedded `"Get the highlights."` interactive showcase with `EAMCET & Cheat Codes` / `Counselling & Cutoffs` / `IPE & JEE 2027` tabs).
   - **Band 2 (`#F5F5F7` — `components/RankEstimator.jsx`)**: *"Estimate your rank. Plan your marks."* — TS EAMCET / AP EAPCET toggle + interactive `25–155` marks slider + normalization-aware rank band output (`Under 500` to `20,000+` with `±5` normalization shift readout and Maths/Physics/Chemistry targets).
   - **Band 3 (`#FFFFFF` — `components/InteractiveTracks.jsx`)**: *"Built for exam day. Not coaching hype."* — Asymmetric `rounded-[28px]` Bento with Subject Shortcuts Switcher (`Physics` / `Maths` / `Chemistry` high-weightage chapters), toggleable `Counselling Docs` & `Exam Hall` interactive checklist (`X/4 Ready`), and Direct WhatsApp Doubt Desk.
   - **Band 4 (`#F5F5F7` — `components/VideoShowcase.jsx`)**: *"Watch the talks. Master the paper."* — 3-card preview (`layout="grid"`, `limit={3}`) + in-page modal, linking to all 23 curated talks on `/talks`.
   - **Band 5 (`#FFFFFF` — `components/FaqAccordion.jsx`)**: Centered `max-w-[820px]` hairline FAQ accordion (*"Questions, answered."*, 5 FAQs).
2. **About & FAQ (`/about` — `app/about/page.jsx`)**:
   - Page hero (*"The truth about college hype."*), mission narrative, stats (`15+`, `₹0`, `TS & AP`), **Student Voices** (3 testimonial cards), and **FAQ Accordion** (`components/FaqAccordion.jsx` + `FAQPage` JSON-LD).
3. **Talks & Strategy Library (`/talks` — `app/talks/page.jsx`)**:
   - Full `VideoShowcase.jsx` (`layout="grid"`) with 5 category filter pills (`All`, `EAMCET Prep`, `Counselling & Cutoffs`, `College Reviews`, `IPE & Boards`, `JEE & B.Tech`), all 23 curated YouTube talks, and an **in-page Video Modal** (`autoplay=1&rel=0`, `Escape` close, `"Open on YouTube →"`).

### SEO & Metadata (`app/layout.jsx`, `app/robots.js`, `app/sitemap.js`)
- `metadataBase: new URL("https://iconicfaculty.com")`, `canonical` per page, OpenGraph (`en_IN`) & Twitter (`summary_large_image`) tags, `EducationalOrganization` + `WebSite` + `FAQPage` JSON-LD, `robots.txt` (disallows `/admin`, `/signin`, `/api/`), and `sitemap.xml` (`/`, `/about`, `/talks`, `/links`, `/privacy-policy`).

---

## 5. Interactive Components & Platform Color Map

### `ParticleText.jsx` (`components/ParticleText.jsx`)
- Renders `"ICONIC\nFACULTY"` onto an offscreen canvas (`willReadFrequently: true`, `font: 900 ${baseFontSize}px`, `baseFontSize = Math.min(canvas.width / 5.5, 240)`).
- Samples alpha pixels to spawn physics particles with cursor repulsion (`radius: 110`, `radiusSq: 12100`).
- **Performance optimizations:** Capped DPR, pauses `requestAnimationFrame` when off-screen via `IntersectionObserver`, and respects `prefers-reduced-motion` by falling back to clean static text.

### `PixelIndiaMap.jsx` (`components/PixelIndiaMap.jsx`)
- SVG (`viewBox="0 0 400 370"`) dot-matrix map generated via `useMemo` + ray-casting `isInside(x, y, poly)` on a `step = 2.35`, `scale = 4`, `dotRadius = 2.8` grid.
- Traces **Telangana** (`TELANGANA_POLY`, 60 vertices) and **Hyderabad** (`HYDERABAD_POLY`, 39 vertices).
- Clears a label strip (`x: 41.5–79`, `y: 54–59.5`) for the pulsing beacon + `HYDERABAD, TELANGANA` label, and applies `<filter id="red-glow">` (`feGaussianBlur stdDeviation="3"`) to `#ff3838` Hyderabad dots.

### Platform Auto-Detection & Color Map (`lib/platform.js`, `components/PlatformIcon.jsx`)
| Platform (`icon`) | Label | Hex Color | Category |
| :--- | :--- | :--- | :--- |
| `youtube` | YouTube | `#FF0000` | Social |
| `instagram` | Instagram | `#E1306C` | Social |
| `whatsapp` | WhatsApp | `#25D366` | Social |
| `telegram` | Telegram | `#0088CC` | Social |
| `twitter` | Twitter / X | `#111111` | Social |
| `linkedin` | LinkedIn | `#0A66C2` | Social |
| `facebook` | Facebook | `#1877F2` | Social |
| `phone` | Phone / Call | `#10B981` | Booking |
| `email` | Email | `#EA4335` | Resources |
| `pdf` | PDF Document | `#DC2626` | Resources |
| `website` | Website | `#800000` | Resources |
| `link` | Other Link | `#6B7280` | Other |

---

## 6. Complete Route, Backend & Database Architecture

### Routes & Page Specs
- **`/`** (`app/page.jsx`): Public landing page.
- **`/links`** (`app/links/page.jsx`, `LinksBoard.jsx`):
  - Brand header with clickable `IF` monogram `<Link href="/">` badge, `"OFFICIAL LINK HUB"` eyebrow, `"Iconic Faculty"` `<h1>` (clean accent text), and subtitle.
  - Live search input (`Search links & PDFs...`), category filter chips (`All`, `Social`, `Booking`, `Resources`, `Other`), and tracked external/PDF cards (`<a href="/l/<slug>">`) firing `POST /api/links/event` (`type: "view"` on load, `type: "click"` on click).
- **`/admin`** (`app/admin/page.jsx`, `AdminStudio.jsx`):
  - Protected by Google OAuth allowlist (`lib/auth.js`).
  - **Tabs:** `Links` (Add Link form + Upload PDF form, per-link Move Up/Down, Toggle Live/Hidden, Inline Edit, Delete to Recycle Bin, per-link Analytics toggle), `Analytics` (Total Views, Total Clicks, Top Sources, Device Split `desktop`/`mobile`/`tablet`), and **Recycle Bin** (30-day countdown per item, **Restore**, **Delete Forever**).
- **`/signin`** (`app/signin/page.jsx`, `SignInCard.jsx`), **`/auth/callback`**, **`/auth/signout`**: Google OAuth flow (`next` validated as relative path).
- **`/privacy-policy`** (`app/privacy-policy/page.jsx`): Privacy Policy page.

### API & Shortlink Contracts
- **`GET /l/[slug]`** (`app/l/[slug]/route.js`):
  - Looks up active, non-deleted link by `slug`; redirects to `/links` if missing.
  - Logs `{ type: "click", link_id, source: "Shortlink", device }` via `recordEvent`.
  - Redirects `307` to `/pdfs/<slug>.pdf` (if `icon === "pdf"`) or `link.url`.
- **`GET /pdfs/[slug]`** (`app/pdfs/[slug]/route.js`):
  - Looks up active `icon === "pdf"` link by `slug` (strips `.pdf` suffix); returns `404` if missing.
  - Reads local `data/pdfs/<file>` or fetches upstream `link.url`; returns `200` with `Content-Type: application/pdf`, `Content-Disposition: inline; filename="<slug>.pdf"`, `Cache-Control: public, max-age=3600`.
- **`POST /api/links/event`** (`app/api/links/event/route.js`):
  - Request JSON: `{ type: "view" | "click", id?: string (UUID), source?: string (max 60 chars) }`.
  - Parses `device` (`desktop` | `mobile` | `tablet`) from `User-Agent`, calls `recordEvent`, returns `200 { ok: true }` (or `400 { ok: false }`).
- **`GET /api/pdfs/[filename]`** (`app/api/pdfs/[filename]/route.js`):
  - Validates `.pdf` extension with `path.basename`; reads from `data/pdfs/`; returns `200` with `Content-Type: application/pdf`, `Content-Disposition: inline; filename="<safeName>"`, `Cache-Control: public, max-age=31536000, immutable`.

### Supabase Schema (`supabase/migrations/`)
Shared Supabase project (`xoqflwfvgpdrzraqicja`) with isolated Iconic Faculty tables & bucket:
- **`0001_iconic_links.sql`**:
  - `public.iconic_social_links`: `id` (`uuid` PK), `title`, `url`, `slug` (`unique`), `icon`, `description`, `category`, `sort_order`, `is_active`, `created_at`, `updated_at` (with `iconic_touch_updated_at()` trigger + RLS `iconic_social_links_public_select` for `is_active = true`).
  - `public.iconic_link_events`: `id` (`uuid` PK), `type` (`'view' | 'click'`), `link_id` (FK → `iconic_social_links` `on delete set null`), `occurred_at`, `source`, `device` (RLS enabled).
  - Seeds 4 default rows (`youtube-lectures`, `whatsapp-help`, `instagram`, `website`).
- **`0002_iconic_recycle_bin.sql`**:
  - Adds `deleted_at timestamptz` and index `iconic_social_links_deleted_idx` to `public.iconic_social_links`.
- **Storage Bucket:** `iconic-pdfs` (public bucket; local fallback `data/pdfs/`).

### Server Actions, Security & Fallback (`lib/links-store.js`, `lib/pdf-storage.js`, `app/admin/actions.js`)
- **PDF Security (`lib/pdf-storage.js`)**: Checks `%PDF-` magic bytes + `.pdf` extension, sanitizes filenames (`Date.now()-<slug>.pdf`), and cleans up old PDFs from storage on replace or permanent delete.
- **30-Day Recycle Bin (`lib/links-store.js`)**: `purgeExpiredTrash()` removes items with `deleted_at` older than 30 days (and deletes their PDFs); `deleteLinkById()` soft-deletes (`is_active: false`, `deleted_at: now`); `restoreLinkById()` clears `deleted_at`; `permanentDeleteLinkById()` hard-deletes row + PDF.
- **JSON Seed Fallback (`data/links-store.json`)**: Used when Supabase env vars are not configured; enforces unique slug checks and throws on Supabase write errors.

---

## 7. Environment Variables & Commands
- **`.env` keys:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, plus admin email allowlist (`ADMIN_EMAILS` / `lib/auth.js`).
- **Commands:** `npm run dev` | `npm run lint` | `npm run build`
