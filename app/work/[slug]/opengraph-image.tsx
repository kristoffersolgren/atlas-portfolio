import { getProject, getAllSlugs } from "@/data/projects";
import { site } from "@/data/site";
import { renderOgImage, tokenToRgb, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og";

// Edge runtime: @vercel/og's WASM renderer with an inlined font, which avoids
// the Node-runtime default-font loading bug during prerender.
export const runtime = "edge";

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = `Case study — ${site.name}`;

// Prerender one card per project at build time (no runtime cost).
export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export default function Image({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);

  if (!project) {
    return renderOgImage({ eyebrow: "Work", title: site.name, subtitle: site.role });
  }

  return renderOgImage({
    eyebrow: project.category,
    title: project.title,
    subtitle: project.tagline,
    meta: `${project.year} · ${project.role}`,
    accent: tokenToRgb(project.accentColor),
  });
}
