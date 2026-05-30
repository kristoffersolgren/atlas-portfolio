import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";

/** Featured work grid. Parallax cover + hover scale lives in ProjectCard. */
export function SelectedWork() {
  const count = String(featuredProjects.length).padStart(2, "0");

  return (
    <section id="work" className="container-page py-section">
      <Reveal>
        <div className="flex items-end justify-between">
          <SectionLabel index={`01 — ${count}`}>Selected Work</SectionLabel>
          <Link
            href="/work"
            className="label-mono link-underline hidden items-center gap-1.5 md:inline-flex"
          >
            All projects <ArrowRight size={14} />
          </Link>
        </div>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-16 md:grid-cols-2">
        {featuredProjects.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={i}
            priority={i === 0}
          />
        ))}
      </div>

      <Reveal className="mt-12 md:hidden">
        <Link
          href="/work"
          className="label-mono link-underline inline-flex items-center gap-1.5"
        >
          All projects <ArrowRight size={14} />
        </Link>
      </Reveal>
    </section>
  );
}
