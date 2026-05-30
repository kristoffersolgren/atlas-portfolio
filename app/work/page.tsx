import type { Metadata } from "next";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { MaskText } from "@/components/motion/MaskText";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects — front-end, motion, and creative development.",
  alternates: { canonical: "/work" },
};

export default function WorkPage() {
  const ordered = [...projects].sort((a, b) => a.order - b.order);

  return (
    <div className="container-page pt-32 md:pt-40">
      <SectionLabel index={`${String(ordered.length).padStart(2, "0")} projects`}>
        Index
      </SectionLabel>
      <MaskText
        as="h1"
        className="text-display mt-6 text-4xl"
        lines={["Selected", "work."]}
      />

      {ordered.length === 0 ? (
        <p className="mt-16 text-lg text-muted">No projects yet — check back soon.</p>
      ) : (
        <div className="mt-16 grid grid-cols-1 gap-x-8 gap-y-16 py-section md:grid-cols-2">
          {ordered.map((project, i) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={i}
              priority={i < 2}
            />
          ))}
        </div>
      )}
    </div>
  );
}
