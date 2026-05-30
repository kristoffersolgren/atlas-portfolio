export type Experience = {
  id: string;
  company: string;
  role: string;
  location?: string;
  start: string; // ISO "2022-03" — month precision
  end: string | "present";
  summary?: string;
  highlights: string[];
  stack?: string[];
  type: "full-time" | "contract" | "freelance" | "internship";
};

export const experience: Experience[] = [
  {
    id: "meridian",
    company: "Studio Meridian",
    role: "Senior Front-end Developer",
    location: "Remote",
    start: "2022-03",
    end: "present",
    summary: "Leading front-end & motion for editorial product work.",
    highlights: [
      "Built the studio's reusable motion system used across client work.",
      "Shipped Lumen OS and Meridian Type as lead front-end.",
      "Mentors two developers on accessibility and performance.",
    ],
    stack: ["Next.js", "TypeScript", "Framer Motion", "WebGL"],
    type: "full-time",
  },
  {
    id: "harbor",
    company: "Harbor",
    role: "Front-end Developer",
    location: "Lisbon, PT",
    start: "2020-06",
    end: "2022-02",
    summary: "Rebuilt the web client around a calm design system.",
    highlights: [
      "Led the React rebuild of the core product.",
      "Authored the accessible chart and component libraries.",
    ],
    stack: ["React", "TypeScript", "D3", "Tailwind"],
    type: "full-time",
  },
  {
    id: "northwind",
    company: "Northwind Agency",
    role: "Creative Developer",
    location: "Berlin, DE",
    start: "2018-09",
    end: "2020-05",
    summary: "Award-driven marketing sites and brand experiences.",
    highlights: [
      "Delivered 12+ campaign sites with scroll-led storytelling.",
      "Two FWA Site of the Day mentions.",
    ],
    stack: ["GSAP", "Three.js", "Vue"],
    type: "full-time",
  },
  {
    id: "freelance",
    company: "Independent",
    role: "Freelance Front-end",
    location: "Remote",
    start: "2017-01",
    end: "2018-08",
    highlights: [
      "Partnered with small studios on interactive landing pages.",
    ],
    stack: ["JavaScript", "GSAP", "Sass"],
    type: "freelance",
  },
];

export const experienceSorted = [...experience].sort((a, b) =>
  b.start.localeCompare(a.start)
);
