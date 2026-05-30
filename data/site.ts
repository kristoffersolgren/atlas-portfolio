export type Social = { label: string; href: string };
export type NavItem = { label: string; href: string };

export const site = {
  name: "Atlas",
  initials: "AT",
  role: "Front-end Developer & Motion Enthusiast",
  email: "hello@atlas.dev",
  location: "Lisbon, PT",
  timezone: "Europe/Lisbon",
  available: true,
  description:
    "Atlas is a front-end developer and motion enthusiast crafting quiet, confident, editorial interfaces with scroll-driven motion.",
  url: "https://atlas.dev",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "X", href: "https://x.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Read.cv", href: "https://read.cv" },
  ] satisfies Social[],
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
  ] satisfies NavItem[],
} as const;
