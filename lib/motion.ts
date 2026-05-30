import type { Transition, Variants } from "framer-motion";

// Motion language distilled from the Mobbin study (design-system.md §1.4):
// slow + intentional — 600–800ms reveals, expo ease-out, ~80ms stagger.
// Nothing bouncy.

// cubic-bezier(0.16, 1, 0.3, 1) — the primary --ease-out-expo reveal ease.
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_OUT_QUINT = [0.22, 1, 0.36, 1] as const;

export const DUR = {
  fast: 0.2,
  base: 0.4,
  slow: 0.7, // scroll reveals, mask text
  slower: 1.1, // hero / page-transition covers
} as const;

export const STAGGER = 0.08; // delay step between staggered children

export const revealTransition: Transition = {
  duration: DUR.slow,
  ease: EASE_OUT_EXPO,
};

// Fade-up used by <Reveal>.
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: revealTransition },
};

// Container that staggers its children.
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: STAGGER, delayChildren: 0.05 },
  },
};

// Line-by-line clip reveal (MaskText): translateY 100% -> 0 inside an overflow clip.
export const maskLine: Variants = {
  hidden: { y: "110%" },
  visible: { y: "0%", transition: { duration: DUR.slow, ease: EASE_OUT_EXPO } },
};

// Word-by-word manifesto reveal.
export const wordReveal: Variants = {
  hidden: { opacity: 0, y: "0.4em" },
  visible: { opacity: 1, y: 0, transition: { duration: DUR.base, ease: EASE_OUT_EXPO } },
};

export const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;
