import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { site } from "@/data/site";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";
import { Parallax } from "@/components/motion/Parallax";

/** Short bio + portrait, link to /about. */
export function AboutTeaser() {
  return (
    <section id="about" className="container-page py-section">
      <SectionLabel>About</SectionLabel>
      <div className="mt-12 grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <Reveal>
            <p className="text-display text-2xl !max-w-none leading-snug md:text-3xl">
              I&apos;m {site.name}, a front-end developer based in{" "}
              {site.location}. For the better part of a decade I&apos;ve helped
              studios and product teams turn ambitious ideas into fast,
              accessible, motion-led interfaces.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-base text-muted">
              My work sits at the seam of engineering and design — design
              systems, performance budgets, and the kind of scroll-driven motion
              that makes a page feel considered rather than decorated.
            </p>
            <Link
              href="/about"
              className="link-underline mt-8 inline-flex items-center gap-1.5 text-fg"
            >
              More about me <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>

        <div className="md:col-span-5">
          <Reveal delay={0.1}>
            <div className="relative aspect-[4/5] overflow-hidden rounded bg-surface">
              <Parallax distance={40} className="h-full w-full">
                <Image
                  src="https://picsum.photos/seed/atlas-portrait/900/1125"
                  alt={`Portrait of ${site.name}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  loading="lazy"
                  className="scale-110 object-cover"
                />
              </Parallax>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
