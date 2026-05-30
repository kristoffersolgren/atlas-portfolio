# Atlas — Design System

A minimal, dark, editorial portfolio. Type does the heavy lifting; motion is the
only decoration. Distilled from a Mobbin study of reference sites and aligned to
[`spec.md`](./spec.md).

> **Files in this system**
> - [`globals.css`](./globals.css) — design tokens (`:root` CSS vars) + base layer + primitives.
> - [`tailwind.config.js`](./tailwind.config.js) — Tailwind theme bound to those vars.
> - This file — the component inventory to build.

---

## 1. Research → principles

Studied on Mobbin (web): **Read.cv**, **Savee**, **Contra** (dark profile + case
study), **Bolt** portfolio template, **Open**, **Quartz**, **Kickstarter**,
**Phantom/agency** index. What carried over:

| Observation | Principle for Atlas |
|---|---|
| Read.cv: near-black canvas, single centered ~640px reading column, **muted year labels in the left gutter**, open line-height | Monochrome canvas, `--measure` reading column, mono meta in the gutter |
| Savee / Open: oversized grotesque display, tiny **uppercase mono labels** in corners, arrow-suffixed links | Display type ramps hard (`--text-4xl/5xl`); `.label-mono`; `→` affordances |
| Contra dark profile: project list as **big display-type rows** with `→`, ghosted secondary items | `.list-row` interactive index pattern |
| Bolt: hero with **accent-colored second line**, pill CTAs, `year • duration` meta, tag pills, **metric callouts** in accent | `.btn` pills, `.tag`, `.metric`, accent used *sparingly* |
| Contra case study: labeled sections (*Challenge / Process / Result*), captioned media | Case-study template with labeled blocks |
| Quartz / Contra index: hairline-divided rows, title left + description right + affordance | `.hairline`, `.list-row` |
| Kickstarter / Phantom: bold statement type, thin line as decoration, restraint | Manifesto reveal; grain + motion instead of graphics |

**Distilled rules**
1. **Color:** dark `#0A0A0A` canvas, off-white text, one **restrained** accent (warm bone by default, indigo signal optional). Accent only on links, hovers, metric callouts.
2. **Type:** serif/grotesque **display** + grotesque **sans** body + **mono** for all meta/labels (uppercase, wide-tracked).
3. **Space:** generous. Reading column ≈ 640px, big section gaps (`--space-section`), meta lives in the left gutter.
4. **Motion:** slow + intentional. 600–800ms reveals, expo ease-out, ~80ms stagger. Nothing bouncy. `prefers-reduced-motion` kills all of it.

---

## 2. Tokens (quick reference)

Full definitions in `globals.css`. Use the Tailwind aliases:

- **Color:** `bg` `bg-elevated` `surface` `surface-hover` `line` `line-strong` `fg` `fg-strong` `muted` `faint` `bone` `signal` `accent` `accent-fg` `positive` `focus` — all support opacity, e.g. `text-fg/60`.
- **Type families:** `font-display` `font-sans` `font-mono`.
- **Type scale:** `text-xs … text-5xl` (fluid clamps; `4xl`/`5xl` are the kinetic hero).
- **Tracking:** `tracking-tighter|tight|normal|wide|label`. **Leading:** `leading-none|tight|snug|normal|relaxed`.
- **Layout:** `max-w-container|measure|measure-wide`, `px-gutter`, `gap-block`, `py-section`.
- **Motion:** `ease-out-expo|out-quint|in-out|out-soft`, `duration-fast|base|slow|slower`.
- **Primitives (CSS classes):** `.container-page` `.measure` `.label-mono` `.hairline` `.btn .btn-primary .btn-ghost` `.tag` `.metric` `.link-underline` `.surface` `.list-row` `.grain` `.text-display` `.mask-line` `.marquee`.

---

## 3. Component inventory

Grouped to match the suggested `components/` structure in `spec.md`. Legend:
**[C]** = client component (`"use client"`, interactivity/motion) · **[S]** =
server component (static) · **[F]** = behind a feature flag.

### `components/layout/` — global chrome

| Component | [C/S] | Purpose & notes |
|---|---|---|
| **`Header`** | C | Sticky minimal nav: `Atlas`/initials left, menu right. Shrinks/hides on scroll-down, shows on scroll-up. Transparent → `bg-bg/80` backdrop-blur when scrolled. |
| **`Nav`** | C | Desktop inline links (`Work`, `About`) with `.link-underline`. Active-route state. |
| **`MobileMenu`** | C | Fullscreen overlay (`bg-bg-elevated`), staggered link reveal, focus-trapped, `Esc`/scrim to close, `aria-expanded`/`aria-modal`, body scroll lock. |
| **`Footer`** | C | Email (`CopyEmail`), socials, **back-to-top**, credits, live `Clock`. Big `.text-display` "Let's talk" / email line. |
| **`Preloader`** | C | First-visit only: counter `0→100` or name reveal, then lift. Gated by `sessionStorage`; hard timeout escape; skipped under reduced-motion. |
| **`ScrollProgress`** | C | Thin top bar or `%` readout driven by Framer `useScroll` scaleX. |
| **`Cursor`** | C·F | Custom dot, scales on interactive hover, lags via spring. Disabled on touch + reduced-motion. |
| **`Grain`** | S | Fixed film-grain overlay — render `<div className="grain" />`; needs `/public/noise.svg`. |
| **`SkipLink`** | S | `.skip-link` "Skip to content" → `#main`. |
| **`Providers`** | C | Wraps Lenis provider, cursor context, reduced-motion context. |

### `components/motion/` — reusable motion primitives

| Component | [C/S] | Purpose & notes |
|---|---|---|
| **`Reveal`** | C | Fade-up / opacity on `whileInView` (once). Props: `delay`, `y`, `as`. The default wrapper for sections. |
| **`MaskText`** | C | Line-by-line clip reveal (`.mask-line > span` translateY 100%→0). Splits children into lines; keeps real text in DOM for SR. |
| **`WordReveal`** | C | Manifesto word-by-word stagger on scroll (intro section). |
| **`Parallax`** | C | `useScroll` + `useTransform` on `y`/`scale` for project imagery & hero type. Reduced-motion → static. |
| **`Magnetic`** | C | Pointer-following translate on buttons/links; springs back on leave. Touch → no-op. |
| **`Marquee`** | C | Infinite horizontal track (`.marquee`), duplicated content, pauses on hover/focus, respects reduced-motion. |
| **`PageTransition`** | C | `AnimatePresence` cover/fade between routes; syncs with Lenis scroll reset. |
| **`Stagger`** | C | Container that staggers children (`--stagger` step) — list rows, nav links, tags. |

### `components/sections/` — home page (in scroll order, per spec §2)

| Component | [C/S] | Purpose & notes |
|---|---|---|
| **`Hero`** | C | Name **Atlas**, role line, location/availability dot, scroll cue. Kinetic `.text-display` reacting to scroll (`Parallax`). LCP-critical — keep light. |
| **`Manifesto`** | C | 1–2 sentence statement, `WordReveal` on scroll. `.measure-wide`. |
| **`SelectedWork`** | C | 3–5 featured projects as `.list-row`s or big cards with **hover-preview** thumbnail that follows cursor / fades in. Parallax on imagery. `label-mono` "Selected Work". |
| **`AboutTeaser`** | S+C | Short bio + photo (`next/image`), `.link-underline` → `/about`. |
| **`ExperienceTimeline`** | S | Condensed latest 3–4 roles; year in gutter, role + company + highlights. Reused full on `/about`. |
| **`Capabilities`** | C | Skills/stack as `Marquee` and/or grouped list. |
| **`Contact`** | C | Email copy-to-clipboard CTA, socials, big display line. Often merged into `Footer`. |

### `components/ui/` — atoms & content pieces

| Component | [C/S] | Purpose & notes |
|---|---|---|
| **`ProjectCard`** | S+C | Featured/index card: cover (`next/image`, blur), title, `tagline`, `year • role` meta, `Tag`s, optional `.metric`. Consistent aspect ratio (`object-cover`). |
| **`ProjectRow`** | C | `.list-row` variant for `/work` index & Selected Work — title left, meta right, trailing `→`, surface hover. |
| **`Tag`** | S | `.tag` chip for tech/category. |
| **`TagFilter`** | C | `/work` filter-by-tag/year + sort control; empty-result state. |
| **`Button`** | S+C | `.btn` (`primary`/`ghost`), optional `Magnetic` wrap, optional trailing icon (`↓`/`→`). |
| **`CopyEmail`** | C | Copies `site.email`, toast/checkmark confirm; HTTPS guard + `mailto:` fallback. |
| **`Clock`** | C | Live local time in Atlas's TZ via `Intl.DateTimeFormat({ timeZone })`; blinking colon; hydration-safe. |
| **`AvailabilityBadge`** | S | `positive` dot + "Available for work" / status. |
| **`SectionLabel`** | S | `.label-mono` eyebrow + optional index (`01 — 04`). |
| **`Divider`** | S | `.hairline`. |
| **`Toast`** | C | Lightweight confirmation (copy-email). |

### Case-study template — `components/sections/casestudy/` (for `/work/[slug]`)

| Component | [C/S] | Purpose & notes |
|---|---|---|
| **`CaseStudyHero`** | C | Big title, `tagline`, meta grid (year / role / client / stack), cover with `Parallax`. Handles missing optional fields. |
| **`CaseStudyOverview`** | S | Labeled blocks (*Overview / Role / Stack / Contributions*) — gutter-label + body, per Contra. |
| **`CaseStudyBody`** | S | MDX render (`next-mdx-remote`); falls back to structured `summary` if body missing. |
| **`MediaFigure`** | C | `next/image`/video with caption; lazy + blur; reveal on scroll. |
| **`Gallery`** | C | Grid/stack of `MediaFigure`s with varied ratios. |
| **`MetricRow`** | S | Outcome metrics in `.metric` accent. |
| **`NextProject`** | C | Big display link to next case study; wraps around if last (handles single-project edge case). |
| **`mdx-components`** | S | MDX element map → styled `h2/h3/p/ul/blockquote/img/code`. |

### Page-level & misc

| Component | [C/S] | Purpose & notes |
|---|---|---|
| **`NotFound`** | C | On-brand `/404` — big display, `.link-underline` home. |
| **`WorkIndex`** | C | `/work` — `ProjectRow` list + `TagFilter`; empty state. |
| **`AboutLong`** | S | `/about` — long bio, full `ExperienceTimeline`, `SkillGroups`, awards. |
| **`SkillGroups`** | S | Skills grouped by category, optional proficiency. |
| **`Awards`** | S·F | Recognition list (optional). |
| **`Playground`** | C·F | Motion experiments (optional, flagged). |
| **`OgImage`** | S·F | `@vercel/og` per-project social card. |
| **`ContactForm`** | C·F | Optional — validation, honeypot, success/error states. |

### `lib/` — supporting (not components, but required)

`cn` (clsx/twMerge) · `useReducedMotion` · `useLenis` provider · `formatDate`
(derive "Mar 2022 — Present" + duration) · `useScrollDirection` (header) ·
`copyToClipboard` · `useMediaQuery`/`useIsTouch`.

---

## 4. Build order

Per `spec.md §7`: **tokens are done** (these files). Next →
**(2)** seed `data/` · **(3)** static, accessible structure with the primitives
above · **(4)** motion layer (`motion/*`, Lenis, preloader, progress) ·
**(5)** polish (hover previews, cursor, magnetic, marquee, clock, grain) ·
**(6)** reduced-motion + a11y + LCP + metadata/OG/sitemap.

## 5. Open questions (from spec — confirm before deep build)

- One signal accent globally, or per-project accents? *(Tokens support both: `--accent` defaults to bone; set `--accent: var(--signal)` or a per-project value inline.)*
- `/playground` in v1?
- Real contact form vs `mailto:`/copy-email?
- Project count at launch (does `/work` need filtering)?
- Dark-only forever? *(Current tokens assume yes — single dark theme, no toggle.)*
