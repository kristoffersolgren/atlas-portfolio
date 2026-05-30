export type SkillGroup = {
  category: string;
  skills: { name: string; level?: 1 | 2 | 3 | 4 | 5 }[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: [
      { name: "TypeScript", level: 5 },
      { name: "JavaScript", level: 5 },
      { name: "GLSL", level: 3 },
      { name: "HTML & CSS", level: 5 },
    ],
  },
  {
    category: "Frameworks",
    skills: [
      { name: "Next.js", level: 5 },
      { name: "React", level: 5 },
      { name: "Vue", level: 3 },
    ],
  },
  {
    category: "Motion",
    skills: [
      { name: "Framer Motion", level: 5 },
      { name: "GSAP", level: 4 },
      { name: "Lenis", level: 4 },
      { name: "Three.js", level: 3 },
    ],
  },
  {
    category: "Tooling",
    skills: [
      { name: "Tailwind", level: 5 },
      { name: "Storybook", level: 4 },
      { name: "Figma", level: 4 },
      { name: "Vercel", level: 5 },
    ],
  },
];

// Flat marquee list for the Capabilities section.
export const capabilities: string[] = [
  "Front-end Architecture",
  "Motion Design",
  "Design Systems",
  "WebGL & Shaders",
  "Accessibility",
  "Performance",
  "Interaction Design",
  "Creative Development",
];
