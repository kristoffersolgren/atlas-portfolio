import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/data/site";
import { skillGroups } from "@/data/skills";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MaskText } from "@/components/motion/MaskText";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: site.description,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const now = new Date();

  return (
    <div className="pt-32 md:pt-40">
      <div className="container-page">
        <SectionLabel>About</SectionLabel>
        <MaskText
          as="h1"
          className="text-display mt-6 text-4xl"
          lines={["Front-end with", "a feel for motion."]}
        />

        <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <Reveal>
              <p className="text-lg leading-relaxed text-fg md:text-xl">
                I&apos;m {site.name}, a front-end developer based in {site.location}.
                I build interfaces where engineering rigor and editorial restraint
                meet — fast, accessible, and animated only where motion earns its
                place.
              </p>
              <p className="mt-6 text-base text-muted">
                Over nearly a decade I&apos;ve worked across product teams and
                studios, leading design-system efforts, owning performance budgets,
                and shipping scroll-driven experiences that feel considered rather
                than decorated. I care about the seams: type, timing, and the small
                interactions most people never notice but always feel.
              </p>
            </Reveal>
          </div>
          <div className="md:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative aspect-[4/5] overflow-hidden rounded bg-surface">
                <Image
                  src="https://picsum.photos/seed/atlas-portrait/900/1125"
                  alt={`Portrait of ${site.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <ExperienceTimeline now={now} />

      <section className="container-page pb-section">
        <SectionLabel>Skills</SectionLabel>
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 md:grid-cols-4">
          {skillGroups.map((group) => (
            <Reveal key={group.category}>
              <h2 className="label-mono">{group.category}</h2>
              <ul className="mt-4 space-y-2">
                {group.skills.map((s) => (
                  <li key={s.name} className="text-base text-fg">
                    {s.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
