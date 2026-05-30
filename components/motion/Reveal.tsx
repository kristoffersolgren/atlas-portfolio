"use client";

import { motion } from "framer-motion";
import type { ElementType, ReactNode } from "react";
import { DUR, EASE_OUT_EXPO, VIEWPORT } from "@/lib/motion";

type RevealProps = {
  children: ReactNode;
  /** Delay in seconds before the reveal fires. */
  delay?: number;
  /** Vertical travel distance in px. */
  y?: number;
  as?: ElementType;
  className?: string;
};

/**
 * Default section wrapper: fade-up on first scroll into view.
 * Reduced motion is handled globally — Framer reads the OS setting and the
 * `[data-reveal]` CSS rule in globals.css renders the final state.
 */
export function Reveal({
  children,
  delay = 0,
  y = 24,
  as = "div",
  className,
}: RevealProps) {
  const MotionTag = motion(as as ElementType);
  return (
    <MotionTag
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DUR.slow, ease: EASE_OUT_EXPO, delay }}
    >
      {children}
    </MotionTag>
  );
}
