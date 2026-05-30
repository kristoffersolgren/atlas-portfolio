"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";

type ParallaxProps = {
  children: ReactNode;
  /** Total vertical travel across the scroll range, in px. */
  distance?: number;
  className?: string;
};

/**
 * Translates children on `y` as the element passes through the viewport,
 * driven by Framer's useScroll (which reads Lenis-updated window scroll).
 * Reduced motion → static.
 */
export function Parallax({
  children,
  distance = 80,
  className,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={reduced ? undefined : { y }}>{children}</motion.div>
    </div>
  );
}
