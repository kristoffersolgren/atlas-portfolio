// Derive display dates + duration from "YYYY-MM" strings, per spec §4.
// Kept as strings to dodge timezone parsing surprises.

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

function parse(value: string): { year: number; month: number } {
  const [y, m] = value.split("-").map(Number);
  return { year: y, month: (m ?? 1) - 1 };
}

/** "2022-03" -> "Mar 2022"; "present" -> "Present". */
export function formatMonth(value: string | "present"): string {
  if (value === "present") return "Present";
  const { year, month } = parse(value);
  return `${MONTHS[month]} ${year}`;
}

/** "Mar 2022 — Present" style range. */
export function formatRange(start: string, end: string | "present"): string {
  return `${formatMonth(start)} — ${formatMonth(end)}`;
}

/**
 * Human duration between start and end. `now` is injected so callers can keep
 * this pure / SSR-stable. Never returns negative values.
 */
export function formatDuration(
  start: string,
  end: string | "present",
  now: Date = new Date()
): string {
  const s = parse(start);
  const e =
    end === "present"
      ? { year: now.getFullYear(), month: now.getMonth() }
      : parse(end);

  let months = (e.year - s.year) * 12 + (e.month - s.month) + 1;
  if (months < 1) months = 1;

  const years = Math.floor(months / 12);
  const rem = months % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (rem) parts.push(`${rem} mo${rem > 1 ? "s" : ""}`);
  return parts.join(" ") || "1 mo";
}
