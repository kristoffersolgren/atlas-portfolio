"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

/**
 * Live local time in Atlas's timezone via Intl.DateTimeFormat (fixed timeZone,
 * NOT the visitor's). Renders nothing until mounted to avoid hydration drift.
 */
export function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: site.timezone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000 * 10);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="label-mono tabular-nums" suppressHydrationWarning>
      {time ? `${time} ${site.location}` : site.location}
    </span>
  );
}
