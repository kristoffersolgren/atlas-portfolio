// data/projects.ts — typed local content for case studies.
// Imagery uses seeded picsum.photos URLs (configured in next.config.mjs).

export type ProjectCategory = "Web" | "Product" | "Experiment" | "Brand";

export type ImageAsset = {
  src: string;
  alt: string; // required — accessibility
  width: number;
  height: number; // store dims to prevent layout shift
  blurDataURL?: string; // base64 placeholder
  type?: "image" | "video";
  poster?: string;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  year: number;
  role: string;
  client?: string;
  category: ProjectCategory;
  tags: string[];
  featured: boolean;
  order: number;
  cover: ImageAsset;
  gallery: ImageAsset[];
  summary: string;
  contributions: string[];
  stack: string[];
  links?: { live?: string; repo?: string; caseStudy?: string };
  accentColor?: string;
  metrics?: { label: string; value: string }[];
  status: "live" | "archived" | "concept";
};

// A neutral, dark blur placeholder so images never pop in against the canvas.
const BLUR =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMCAxMCI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjMTQxNDE0Ii8+PC9zdmc+";

function cover(seed: string, alt: string): ImageAsset {
  return {
    src: `https://picsum.photos/seed/${seed}/1600/1000`,
    alt,
    width: 1600,
    height: 1000,
    blurDataURL: BLUR,
  };
}

function shot(seed: string, alt: string, caption?: string): ImageAsset {
  return {
    src: `https://picsum.photos/seed/${seed}/1400/1050`,
    alt,
    width: 1400,
    height: 1050,
    blurDataURL: BLUR,
    caption,
  };
}

export const projects: Project[] = [
  {
    slug: "lumen-os",
    title: "Lumen OS",
    tagline: "A spatial operating system for ambient computing.",
    year: 2024,
    role: "Lead Front-end & Motion",
    client: "Lumen Labs",
    category: "Product",
    tags: ["Next.js", "WebGL", "Design System"],
    featured: true,
    order: 1,
    accentColor: "91 91 214",
    cover: cover("lumen-os-cover", "Lumen OS interface on a dark display"),
    summary:
      "Lumen OS reimagines the desktop as a calm, spatial canvas. I led the front-end and motion work — building a fluid window system, a token-driven design language, and scroll-synced transitions that make the whole interface feel alive without ever shouting.",
    contributions: [
      "Architected the component and motion system from scratch in Next.js.",
      "Built a WebGL-backed ambient background reacting to system state.",
      "Defined the spring + easing language used across every transition.",
      "Shipped a fully keyboard-navigable, reduced-motion-aware shell.",
    ],
    stack: ["Next.js", "TypeScript", "Framer Motion", "WebGL", "Tailwind"],
    metrics: [
      { label: "Time-to-interactive", value: "−38%" },
      { label: "Daily active users", value: "+2.4×" },
    ],
    links: { live: "https://example.com", caseStudy: "/work/lumen-os" },
    status: "live",
    gallery: [
      shot("lumen-1", "Lumen OS home canvas", "The ambient home canvas at rest."),
      shot("lumen-2", "Lumen OS window manager", "Spatial window tiling in motion."),
      shot("lumen-3", "Lumen OS settings panel", "Token-driven settings surfaces."),
    ],
  },
  {
    slug: "meridian-type",
    title: "Meridian Type",
    tagline: "A variable typeface storefront with kinetic specimens.",
    year: 2024,
    role: "Front-end & Interaction",
    client: "Studio Meridian",
    category: "Web",
    tags: ["Next.js", "Variable Fonts", "Motion"],
    featured: true,
    order: 2,
    cover: cover("meridian-cover", "Large kinetic typography specimen"),
    summary:
      "An editorial storefront for a variable typeface family. Every specimen is interactive — weight, optical size and slant respond to the cursor and the scroll position, turning the act of browsing into a typographic performance.",
    contributions: [
      "Built real-time variable-font controls wired to scroll and pointer.",
      "Designed the kinetic specimen layouts and reveal choreography.",
      "Optimised font loading so the hero specimen is LCP-friendly.",
    ],
    stack: ["Next.js", "TypeScript", "Framer Motion", "CSS Houdini"],
    metrics: [
      { label: "Trial → license", value: "+61%" },
      { label: "Avg. session", value: "4m 12s" },
    ],
    links: { live: "https://example.com" },
    status: "live",
    gallery: [
      shot("meridian-1", "Variable font weight axis demo", "Dragging the weight axis."),
      shot("meridian-2", "Type specimen grid", "Specimen grid with hover reveals."),
    ],
  },
  {
    slug: "harbor-finance",
    title: "Harbor",
    tagline: "Calm personal finance, rebuilt around clarity.",
    year: 2023,
    role: "Senior Front-end Developer",
    client: "Harbor",
    category: "Product",
    tags: ["React", "Data Viz", "Design System"],
    featured: true,
    order: 3,
    cover: cover("harbor-cover", "Harbor finance dashboard"),
    summary:
      "Harbor is a personal-finance product that trades dashboards-of-doom for a single calm narrative. I rebuilt the front-end around a restrained design system and smooth, legible data visualisations that respect the user's attention.",
    contributions: [
      "Led a ground-up rebuild of the web client in React.",
      "Created an accessible chart library with reduced-motion fallbacks.",
      "Established the component library now used across web and mobile.",
    ],
    stack: ["React", "TypeScript", "D3", "Tailwind", "Storybook"],
    metrics: [
      { label: "Support tickets", value: "−44%" },
      { label: "WCAG", value: "AA" },
    ],
    links: { live: "https://example.com", repo: "https://github.com" },
    status: "live",
    gallery: [
      shot("harbor-1", "Harbor spending overview", "The single-narrative overview."),
      shot("harbor-2", "Harbor budgeting flow", "Budget allocation, step by step."),
      shot("harbor-3", "Harbor charts", "Accessible, animated charts."),
    ],
  },
  {
    slug: "aurora-festival",
    title: "Aurora",
    tagline: "An immersive site for a generative-art festival.",
    year: 2023,
    role: "Creative Developer",
    category: "Experiment",
    tags: ["WebGL", "Shaders", "Three.js"],
    featured: true,
    order: 4,
    accentColor: "120 200 140",
    cover: cover("aurora-cover", "Generative aurora visuals"),
    summary:
      "A microsite for a generative-art festival, built as a single scrolling shader experience. Visitors travel through an evolving aurora that responds to scroll velocity, with the schedule and lineup surfacing as they descend.",
    contributions: [
      "Wrote the GLSL shaders driving the full-screen aurora.",
      "Synced shader uniforms to Lenis scroll velocity and position.",
      "Built graceful fallbacks for low-power and reduced-motion devices.",
    ],
    stack: ["Three.js", "GLSL", "Next.js", "Lenis"],
    metrics: [
      { label: "Tickets sold", value: "Sold out" },
      { label: "Avg. scroll depth", value: "92%" },
    ],
    links: { live: "https://example.com" },
    status: "archived",
    gallery: [
      shot("aurora-1", "Aurora shader hero", "The opening shader frame."),
      shot("aurora-2", "Aurora lineup reveal", "Lineup emerging from the field."),
    ],
  },
];

// ---- Selectors -------------------------------------------------------------

export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => a.order - b.order);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return projects.map((p) => p.slug);
}

// Next project for the case-study footer; wraps around for the last one.
export function getNextProject(slug: string): Project {
  const ordered = [...projects].sort((a, b) => a.order - b.order);
  const i = ordered.findIndex((p) => p.slug === slug);
  return ordered[(i + 1) % ordered.length];
}
