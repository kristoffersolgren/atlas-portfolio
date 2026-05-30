"use client";

import { motion, useScroll, useSpring } from "framer-motion";

/** Thin top progress bar driven by document scroll, scaleX 0 → 1. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-nav h-0.5 origin-left bg-accent/80"
    />
  );
}
