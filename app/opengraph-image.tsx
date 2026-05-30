import { site } from "@/data/site";
import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

export const runtime = "edge";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = `${site.name} — ${site.role}`;

export default function Image() {
  return renderOgImage({
    eyebrow: site.role,
    title: site.name,
    subtitle: site.description,
    meta: site.location,
  });
}
