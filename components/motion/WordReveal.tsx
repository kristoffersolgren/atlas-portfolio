"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";
import { staggerContainer, wordReveal, VIEWPORT } from "@/lib/motion";

type WordRevealProps = {
  text: string;
  as?: ElementType;
  className?: string;
};

/** Manifesto word-by-word stagger on scroll. Words stay as real text nodes. */
export function WordReveal({ text, as = "p", className }: WordRevealProps) {
  const MotionTag = motion(as as ElementType);
  const words = text.split(" ");
  return (
    <MotionTag
      className={className}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span className="inline-block" variants={wordReveal}>
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
