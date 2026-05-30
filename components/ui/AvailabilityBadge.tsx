import { site } from "@/data/site";

/** Pulsing positive dot + status text. */
export function AvailabilityBadge() {
  return (
    <span className="label-mono inline-flex items-center gap-2">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-positive opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-positive" />
      </span>
      {site.available ? "Available for work" : "Currently booked"}
    </span>
  );
}
