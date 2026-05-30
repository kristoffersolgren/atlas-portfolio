"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import dynamic from "next/dynamic";
import { ArrowDown } from "lucide-react";
import { site } from "@/data/site";
import { EASE_OUT_EXPO, DUR } from "@/lib/motion";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";

// Client-only and code-split so the WebGL bundle never blocks the hero's LCP.
const HeroSphere = dynamic(() => import("@/components/three/HeroSphere"), {
  ssr: false,
});

/** Kinetic hero. Name reacts to scroll via parallax; LCP-critical so kept light. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden pt-24"
    >
      <HeroSphere />

      <div className="container-page relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
        >
          <AvailabilityBadge />
        </motion.div>

        <motion.h1
          className="text-display mt-8 text-5xl"
          style={reduced ? undefined : { y, opacity }}
        >
          <span className="block overflow-hidden">
            <motion.span
              className="block"
              initial={{ y: "110%" }}
              animate={{ y: "0%" }}
              transition={{ duration: DUR.slower, ease: EASE_OUT_EXPO, delay: 0.1 }}
            >
              {site.name}
            </motion.span>
          </span>
        </motion.h1>

        <motion.p
          className="mt-8 max-w-measure-wide text-lg text-muted md:text-xl"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: DUR.slow, ease: EASE_OUT_EXPO, delay: 0.4 }}
        >
          {site.role}. Crafting quiet, confident interfaces where motion is the
          only decoration.
        </motion.p>
      </div>

      <motion.div
        className="container-page absolute inset-x-0 bottom-10 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DUR.slow, delay: 0.8 }}
      >
        <span className="label-mono inline-flex items-center gap-2 text-faint">
          <motion.span
            aria-hidden
            animate={reduced ? undefined : { y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={14} />
          </motion.span>
          Scroll
        </span>
      </motion.div>
    </section>
  );
}
