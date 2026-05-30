import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getAllSlugs, getNextProject } from "@/data/projects";
import { site } from "@/data/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { CaseStudyHero } from "@/components/sections/casestudy/CaseStudyHero";
import { CaseStudyOverview } from "@/components/sections/casestudy/CaseStudyOverview";
import { MetricRow } from "@/components/sections/casestudy/MetricRow";
import { Gallery } from "@/components/sections/casestudy/Gallery";
import { NextProject } from "@/components/sections/casestudy/NextProject";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: Params): Metadata {
  const project = getProject(params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      // og:image is supplied automatically by ./opengraph-image.tsx.
      title: `${project.title} — ${site.name}`,
      description: project.tagline,
      url: `${site.url}/work/${project.slug}`,
      type: "article",
    },
  };
}

export default function CaseStudyPage({ params }: Params) {
  const project = getProject(params.slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);
  const url = `${site.url}/work/${project.slug}`;

  // CreativeWork + breadcrumb trail for rich results.
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#work`,
        name: project.title,
        headline: `${project.title} — ${project.tagline}`,
        description: project.summary,
        url,
        image: `${url}/opengraph-image`,
        dateCreated: String(project.year),
        keywords: project.tags.join(", "),
        creator: { "@type": "Person", name: site.name, url: site.url },
        ...(project.client ? { sourceOrganization: { "@type": "Organization", name: project.client } } : {}),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name: "Work", item: `${site.url}/work` },
          { "@type": "ListItem", position: 3, name: project.title, item: url },
        ],
      },
    ],
  };

  // Per-project accent override (spec §4 — optional theming).
  const style = project.accentColor
    ? ({ "--accent": project.accentColor } as React.CSSProperties)
    : undefined;

  return (
    <article style={style}>
      <JsonLd data={structuredData} />
      <CaseStudyHero project={project} />
      <CaseStudyOverview project={project} />
      <MetricRow project={project} />
      <Gallery items={project.gallery} />
      <NextProject project={next} />
    </article>
  );
}
