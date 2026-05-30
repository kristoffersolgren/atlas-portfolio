# Atlas — Portfolio Site Spec

A portfolio for **Atlas**, a fictional front-end developer. The aesthetic target is
[Yuta Abe's site](https://landing.love) — minimal, dark, typographic, with scroll-driven
motion as the primary form of "decoration." No clutter, lots of negative space, type does
the heavy lifting, and almost everything animates on entry/scroll.

---

## 1. Design Direction

**Mood:** quiet, confident, editorial. Dark canvas, high-contrast type, restrained accent color.
Motion is everywhere but *slow and intentional* — nothing bouncy or playful.

| Token | Value | Notes |
|---|---|---|
| Background | `#0A0A0A` (near-black) | Slight warmth, not pure `#000` |
| Foreground | `#EDEDED` | Off-white body text |
| Muted | `#7A7A7A` | Captions, meta, dividers |
| Accent | `#E8E0D4` / one signal color (e.g. `#5B5BD6`) | Used sparingly — links, hover states |
| Surface | `#141414` | Cards, hovered rows |

- **Type:** large display serif or grotesque sans for headings (e.g. *Editorial New*, *Neue Montreal*,
  *Inter Tight*), monospace for meta/labels (e.g. *JetBrains Mono*). Self-host via `next/font`.
- **Layout:** generous margins, 12-col grid, baseline rhythm. Mostly single-column long-scroll.
- **Cursor:** optional custom cursor (small dot that scales on interactive elements). Behind a feature flag.
- **Grain/noise:** subtle film-grain overlay (`mix-blend` + SVG noise) for texture. Very low opacity.

---

## 2. Site Map / Pages

This is a **single-page-first** site with a few real routes. Most content lives on `/`.

| Route | Purpose |
|---|---|
| `/` | Home — hero, selected work, about teaser, experience, contact. The main scroll experience. |
| `/work` | Full project index (grid/list of all projects, filterable). |
| `/work/[slug]` | Individual case study / project detail. |
| `/about` | Long-form about, full experience timeline, skills, awards. |
| `/playground` *(optional)* | Experiments, motion demos, fun stuff. Behind a flag. |
| `/404` | Custom not-found, on-brand. |
| `/api/contact` *(optional)* | Serverless route for the contact form. |

### Home page sections (top → bottom)
1. **Hero** — name "Atlas", role line ("Front-end developer & motion enthusiast"), location/availability,
   subtle scroll-cue. Large kinetic type that reacts to scroll.
2. **Intro / manifesto** — 1–2 sentences, word-by-word reveal on scroll.
3. **Selected Work** — 3–5 featured projects. Big hover-preview thumbnails; image scales/parallax on scroll.
4. **About teaser** — short bio + photo, link to `/about`.
5. **Experience** — condensed timeline (latest 3–4 roles), link to full timeline.
6. **Capabilities / Stack** — marquee or list of skills/tools.
7. **Contact / Footer** — email (copy-to-clipboard), socials, "back to top", credits, time/clock in Atlas's TZ.

### Global UI
- **Header / nav** — minimal: logo/initials left, menu right. Collapses to a fullscreen overlay menu on mobile.
- **Scroll progress indicator** — thin bar or % readout.
- **Page transitions** — fade/cover between routes (Framer Motion `AnimatePresence`).
- **Preloader** — first-visit only (counter 0→100 or name reveal), then dismissed and cached in `sessionStorage`.

---

## 3. Feature List

### Core
- [ ] Responsive dark-mode layout (mobile-first; site is dark-only — no theme toggle by default).
- [ ] Smooth scrolling (Lenis) synced with Framer Motion's `useScroll`.
- [ ] Scroll-triggered reveals: fade-up, mask/clip text reveals, staggered children.
- [ ] Parallax on project imagery and hero type.
- [ ] Magnetic / hover-aware buttons and links.
- [ ] Hover preview on project list (image follows cursor or fades in).
- [ ] Animated page transitions between routes.
- [ ] First-load preloader (counter), gated by `sessionStorage`.
- [ ] Scroll progress indicator.
- [ ] Custom cursor (flagged).
- [ ] Marquee for skills/stack.
- [ ] Copy-email-to-clipboard with toast/confirmation.
- [ ] Live local time for Atlas's timezone in footer.

### Content
- [ ] Project index with filtering by tag/year and sort.
- [ ] Project detail / case-study template (hero, overview, role, stack, gallery, next-project link).
- [ ] Experience timeline (roles + dates + highlights).
- [ ] Skills grouped by category with proficiency (optional).
- [ ] Awards / recognition list (optional).
- [ ] About page with photo and long bio.

### Technical / quality
- [ ] SEO: per-page metadata via Next Metadata API, `sitemap.xml`, `robots.txt`.
- [ ] Open Graph images (static or generated with `@vercel/og`).
- [ ] `next/image` for all imagery (responsive, lazy, blur placeholders).
- [ ] `next/font` self-hosted fonts (no layout shift, no external request).
- [ ] **`prefers-reduced-motion`** respected — disable/await-reduce all motion.
- [ ] Accessible nav (keyboard, focus states, skip-to-content, aria for menu).
- [ ] Analytics (Vercel Analytics or Plausible) — flagged.
- [ ] Contact form (optional) with validation + spam honeypot.

---

## 4. Data Model

Content is fictional and rarely changes → store it as **typed local data** (TS files or MDX),
no DB or CMS needed. Keep it in `/content` (MDX for case studies) and `/data` (TS for structured lists).

### Project

```ts
// data/projects.ts
export type Project = {
  slug: string;              // "lumen-os" — URL-safe, unique
  title: string;             // "Lumen OS"
  tagline: string;           // one-line summary for cards
  year: number;              // 2024
  role: string;              // "Lead Front-end & Motion"
  client?: string;           // "Acme Inc." (optional)
  category: ProjectCategory; // "Web" | "Product" | "Experiment" | "Brand"
  tags: string[];            // ["Next.js", "WebGL", "Design System"]
  featured: boolean;         // show on home "Selected Work"
  order: number;             // manual sort weight for featured section
  cover: ImageAsset;         // card + hero image
  gallery: ImageAsset[];     // case-study media (images/video)
  summary: string;           // 2–3 sentence overview
  contributions: string[];   // bullet list of what Atlas did
  stack: string[];           // tech used
  links?: { live?: string; repo?: string; caseStudy?: string };
  accentColor?: string;      // optional per-project theming
  body?: string;             // MDX path or inline rich content (case study)
  status: "live" | "archived" | "concept";
};

export type ProjectCategory = "Web" | "Product" | "Experiment" | "Brand";

export type ImageAsset = {
  src: string;
  alt: string;               // required — accessibility
  width: number;
  height: number;            // store dims to prevent layout shift
  blurDataURL?: string;      // base64 placeholder
  type?: "image" | "video";
  poster?: string;           // for video
};
```

### Experience (timeline)

```ts
// data/experience.ts
export type Experience = {
  id: string;
  company: string;           // "Studio Meridian"
  role: string;              // "Senior Front-end Developer"
  location?: string;         // "Remote" | "Berlin, DE"
  start: string;             // ISO "2022-03" — month precision is enough
  end: string | "present";   // ISO or "present"
  summary?: string;          // one line
  highlights: string[];      // achievement bullets
  stack?: string[];          // tools used in the role
  type: "full-time" | "contract" | "freelance" | "internship";
};
```

> Derive display dates (e.g. "Mar 2022 — Present") and duration at render time from `start`/`end`.
> Sort by `start` descending. Keep dates as strings to dodge timezone parsing surprises.

### Supporting data

```ts
// data/skills.ts
export type SkillGroup = {
  category: string;          // "Languages" | "Frameworks" | "Motion" | "Tooling"
  skills: { name: string; level?: 1 | 2 | 3 | 4 | 5 }[];
};

// data/site.ts — single source of truth for global content
export const site = {
  name: "Atlas",
  role: "Front-end Developer",
  email: "hello@atlas.dev",
  location: "Lisbon, PT",
  timezone: "Europe/Lisbon",
  available: true,
  socials: [{ label: "GitHub", href: "..." }, /* X, LinkedIn, Read.cv */],
  nav: [{ label: "Work", href: "/work" }, { label: "About", href: "/about" }],
};
```

---

## 5. Tech Stack

| Concern | Choice | Notes |
|---|---|---|
| Framework | **Next.js 14 (App Router)** | RSC by default; mark interactive/motion components `"use client"`. |
| Language | TypeScript (strict) | |
| Styling | **Tailwind CSS** | Custom theme tokens in `tailwind.config.ts`; CSS vars for colors. |
| Animation | **Framer Motion** | `useScroll`, `useTransform`, `whileInView`, `AnimatePresence`, variants. |
| Smooth scroll | **Lenis** (`@studio-freight/lenis`) | Sync rAF with Framer's scroll values. |
| Content | TS data files + **MDX** (`next-mdx-remote` or `@next/mdx`) | Case studies as MDX. |
| Images | `next/image` + `sharp` | Blur placeholders via `plaiceholder` at build. |
| Fonts | `next/font/local` | Self-hosted, subset. |
| Icons | `lucide-react` | Minimal stroke icons. |
| OG images | `@vercel/og` *(optional)* | Dynamic social cards. |
| Forms | Server Action or `/api/contact` + Resend *(optional)* | |
| Analytics | Vercel Analytics / Plausible *(flagged)* | |
| Lint/format | ESLint + Prettier + `prettier-plugin-tailwindcss` | |
| Deploy | **Vercel** | |

### Suggested structure
```
app/
  layout.tsx            # fonts, <html lang>, providers (Lenis, cursor), grain overlay
  page.tsx              # home
  work/page.tsx         # index
  work/[slug]/page.tsx  # case study (generateStaticParams + generateMetadata)
  about/page.tsx
  not-found.tsx
  sitemap.ts  robots.ts
components/
  layout/   (Header, Footer, Nav, Preloader, ScrollProgress, Cursor, Grain)
  motion/   (Reveal, MaskText, Parallax, Magnetic, Marquee, PageTransition)
  sections/ (Hero, SelectedWork, AboutTeaser, ExperienceTimeline, Contact)
  ui/       (ProjectCard, Tag, CopyEmail, Clock)
data/      (projects.ts, experience.ts, skills.ts, site.ts)
content/   (work/*.mdx)
lib/       (formatDate, useReducedMotion, lenis provider, cn)
public/    (images, fonts, og)
```

---

## 6. Edge Cases & Risks

**Motion / scroll**
- `prefers-reduced-motion: reduce` → skip reveals, parallax, preloader, custom cursor; render final state immediately. Non-negotiable.
- Lenis + native scroll-to-anchor conflict → route anchor links through Lenis' `scrollTo`.
- Lenis + `position: sticky` / `100vh` can fight → test sticky sections carefully; use `svh`/`dvh` units.
- Scroll animations firing before images load → reserve space with known width/height + blur placeholder to avoid jump.
- Hydration mismatch from motion/cursor/clock running on server → gate in `useEffect`/`"use client"`; render static fallback first.
- Preloader trapping users who refresh → cache "seen" in `sessionStorage`; always have a hard timeout/escape so it can't hang.

**Responsive / device**
- Mobile: heavy parallax/cursor hurts perf → disable custom cursor on touch; lighten parallax; respect data-saver.
- Mobile URL bar resize jank with `100vh` → use `dvh`/`svh`.
- Hover-only interactions (project preview) → provide tap/focus equivalents on touch devices.
- Very wide / ultrawide screens → cap content max-width; don't let type lines get unreadable.

**Content / data**
- Long titles, missing optional fields (no client, no live link) → templates must handle gracefully.
- Empty states: zero featured projects, no filter results, single project (no "next project" target → wrap around).
- Image aspect ratios vary → enforce consistent card ratio with `object-cover`; store real dims.
- `end: "present"` formatting and duration math (don't show "-1 months").
- Unique `slug` collisions → validate at build; `generateStaticParams` must cover all, `notFound()` for unknown.
- MDX failing to parse / missing case-study body → fall back to structured summary.

**Accessibility**
- Low-contrast muted text on dark bg must still meet WCAG AA → verify contrast ratios.
- Keyboard nav through animated/overlay menu, focus trapping in mobile menu, visible focus rings.
- Animated text reveals must not hide content from screen readers (keep real text in DOM, animate visually only).
- Marquee must pause on hover/focus and respect reduced motion.

**Performance / SEO**
- Framer Motion bundle size → import per-component, lazy-load non-critical motion, keep hero light for LCP.
- Large hero media hurting LCP → prioritize/preload hero image, compress, use `priority`.
- RSC vs client boundary mistakes → keep data fetching in server components, push only interactivity to client.
- Each route needs real metadata + canonical; generate `sitemap.xml` & `robots.txt`; OG image per project.

**Misc**
- Timezone clock must use `Intl.DateTimeFormat` with fixed `timeZone` (not the visitor's).
- Copy-to-clipboard needs HTTPS + fallback for unsupported browsers.
- Contact form (if built): validation, honeypot/rate-limit, success/error states, no secrets client-side.

---

## 7. Build Phases (suggested order)

1. **Scaffold** — Next 14 + TS + Tailwind, fonts, color tokens, base layout, lint/format.
2. **Data layer** — types + seed `projects`, `experience`, `skills`, `site`; placeholder imagery with dims.
3. **Static structure** — all pages/sections laid out *without* motion; responsive + accessible first.
4. **Motion layer** — Lenis, reveal/mask/parallax primitives, page transitions, preloader, progress bar.
5. **Polish** — hover previews, magnetic links, cursor, marquee, clock, grain, micro-interactions.
6. **Quality pass** — reduced-motion, a11y audit, Lighthouse/LCP, metadata/OG/sitemap, cross-device QA.
7. **Deploy** — Vercel, analytics, final content.

### Open questions to confirm before/while building
- One signal accent color, or per-project accents only?
- Is the `/playground` page in scope for v1?
- Real contact form (needs an email provider) or just a `mailto:`/copy-email?
- How many projects at launch (affects whether `/work` needs filtering)?
- Light mode ever needed, or dark-only forever?
