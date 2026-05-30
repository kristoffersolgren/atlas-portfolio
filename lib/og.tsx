import { ImageResponse } from "next/og";
import { site } from "@/data/site";

/**
 * Shared renderer for dynamically generated Open Graph / Twitter cards.
 * One branded 1200×630 layout, reused by the root and per-case-study routes so
 * every shared link looks consistent with the dark editorial site.
 *
 * Note: this runs in Satori (next/og), not the browser — only flexbox layout is
 * supported and every element with multiple children must set `display: flex`.
 */

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

// Pulled from globals.css design tokens so the card matches the live site.
const BG = "#0A0A0A";
const FG = "#F5F5F5";
const MUTED = "#7A7A7A";
const LINE = "#262626";
const BONE = "#E8E0D4";
const POSITIVE = "#78C88C";

type OgOptions = {
  /** Small uppercase mono-style eyebrow (category / role). */
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Bottom-left meta line, e.g. "2024 · Lead Front-end". */
  meta?: string;
  /** Accent color (any CSS color). Defaults to the bone accent. */
  accent?: string;
};

export function renderOgImage({
  eyebrow,
  title,
  subtitle,
  meta,
  accent = BONE,
}: OgOptions) {
  const host = site.url.replace(/^https?:\/\//, "");

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BG,
          padding: 80,
          color: FG,
          fontFamily: "sans-serif",
          // A faint accent hairline at the very top edge for a touch of polish.
          borderTop: `4px solid ${accent}`,
        }}
      >
        {/* Top row — wordmark + availability dot, eyebrow on the right */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 26,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: MUTED,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                background: POSITIVE,
              }}
            />
            <span>{site.name}</span>
          </div>
          <span>{eyebrow ?? "Portfolio"}</span>
        </div>

        {/* Headline block */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: title.length > 24 ? 76 : 96,
              lineHeight: 1.02,
              fontWeight: 600,
              letterSpacing: -2,
              color: FG,
              maxWidth: 1000,
            }}
          >
            {title}
          </div>
          {subtitle ? (
            <div
              style={{
                display: "flex",
                marginTop: 30,
                fontSize: 36,
                lineHeight: 1.3,
                color: MUTED,
                maxWidth: 920,
              }}
            >
              {subtitle}
            </div>
          ) : null}
        </div>

        {/* Footer row — meta left, url + arrow right */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: `1px solid ${LINE}`,
            paddingTop: 30,
            fontSize: 26,
            color: MUTED,
          }}
        >
          <span style={{ display: "flex" }}>{meta ?? site.role}</span>
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: accent }}>
            <span>{host}</span>
            <span>↗</span>
          </div>
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}

/** Convert a "R G B" token (e.g. "91 91 214") to an `rgb()` string for Satori. */
export function tokenToRgb(token?: string): string | undefined {
  if (!token) return undefined;
  const parts = token.trim().split(/\s+/);
  if (parts.length !== 3) return undefined;
  return `rgb(${parts.join(",")})`;
}
