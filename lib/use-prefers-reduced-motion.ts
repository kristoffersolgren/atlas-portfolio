"use client";

import { useEffect, useState } from "react";

/**
 * Tracks `prefers-reduced-motion`. Returns `false` until mounted so SSR markup
 * matches the client's first paint, then updates from the media query.
 */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return reduced;
}
