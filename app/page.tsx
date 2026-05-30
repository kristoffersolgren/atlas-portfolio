import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Capabilities } from "@/components/sections/Capabilities";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/data/site";

// Person + WebSite graph so search engines understand who the site is about.
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.name,
      url: site.url,
      jobTitle: site.role,
      description: site.description,
      address: { "@type": "PostalAddress", addressLocality: site.location },
      sameAs: site.socials.map((s) => s.href),
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function HomePage() {
  // Stamped once on the server so duration math is stable across hydration.
  const now = new Date();
  return (
    <>
      <JsonLd data={structuredData} />
      <Hero />
      <Manifesto />
      <SelectedWork />
      <AboutTeaser />
      <ExperienceTimeline limit={3} now={now} />
      <Capabilities />
    </>
  );
}
