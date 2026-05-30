"use client";

import type { ReactNode } from "react";

type MarqueeProps = {
  items: ReactNode[];
  className?: string;
  ariaLabel?: string;
};

/**
 * Infinite horizontal marquee. The track is duplicated 2× and animated -50%
 * (see globals.css .marquee). Pauses on hover/focus; CSS reduced-motion media
 * query halts the animation entirely.
 */
export function Marquee({ items, className, ariaLabel }: MarqueeProps) {
  const Track = ({ hidden }: { hidden?: boolean }) => (
    <ul className="marquee__track" aria-hidden={hidden}>
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-12 text-2xl text-fg/70">
          <span>{item}</span>
          <span aria-hidden className="text-faint">
            —
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className={`marquee ${className ?? ""}`}
      aria-label={ariaLabel}
      tabIndex={0}
    >
      <div className="flex">
        <Track />
        <Track hidden />
      </div>
    </div>
  );
}
