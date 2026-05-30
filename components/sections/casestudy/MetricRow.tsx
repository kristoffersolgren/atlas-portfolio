import type { Project } from "@/data/projects";
import { Reveal } from "@/components/motion/Reveal";

/** Outcome metrics in accent. Renders nothing if the project has none. */
export function MetricRow({ project }: { project: Project }) {
  if (!project.metrics?.length) return null;

  return (
    <section className="container-page">
      <Reveal>
        <div className="grid grid-cols-1 gap-8 border-y border-line py-12 sm:grid-cols-2 md:grid-cols-4">
          {project.metrics.map((m) => (
            <div key={m.label}>
              <p className="font-display text-3xl text-accent">{m.value}</p>
              <p className="label-mono mt-2">{m.label}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
