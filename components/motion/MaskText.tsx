"use client";

import { motion } from "framer-motion";
import type { ElementType } from "react";
import { DUR, EASE_OUT_EXPO, STAGGER, VIEWPORT } from "@/lib/motion";

type MaskTextProps = {
  /** Each string is one masked line. Real text stays in the DOM for SR. */
  lines: string[];
  as?: ElementType;
  className?: string;
  delay?: number;
};

/**
 * Line-by-line clip reveal: every line sits in an overflow-clip box and its
 * inner span slides up from 110% -> 0, staggered. Used for display headings.
 */
export function MaskText({
  lines,
  as = "h2",
  className,
  delay = 0,
}: MaskTextProps) {
  const Tag = as as ElementType;
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={VIEWPORT}
            transition={{
              duration: DUR.slow,
              ease: EASE_OUT_EXPO,
              delay: delay + i * STAGGER,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
