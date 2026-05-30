import type { Project } from "@/data/projects";
import { Reveal } from "@/components/motion/Reveal";

/** Labeled blocks (Overview / Contributions / Stack) — gutter label + body. */
export function CaseStudyOverview({ project }: { project: Project }) {
  const Block = ({
    label,
    children,
  }: {
    label: string;
    children: React.ReactNode;
  }) => (
    <Reveal>
      <div className="grid grid-cols-1 gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8">
        <div className="md:col-span-3">
          <h2 className="label-mono">{label}</h2>
        </div>
        <div className="md:col-span-9">{children}</div>
      </div>
    </Reveal>
  );

  return (
    <section className="container-page py-section">
      <Block label="Overview">
        <p className="text-lg leading-relaxed text-fg md:text-xl">
          {project.summary}
        </p>
      </Block>

      <Block label="Contributions">
        <ul className="space-y-3">
          {project.contributions.map((c) => (
            <li key={c} className="flex gap-3 text-base text-muted">
              <span aria-hidden className="text-faint">
                —
              </span>
              {c}
            </li>
          ))}
        </ul>
      </Block>

      <Block label="Stack">
        <p className="text-base text-fg">{project.stack.join(", ")}</p>
        {project.links && (
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="label-mono link-underline"
              >
                Visit live ↗
              </a>
            )}
            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noreferrer"
                className="label-mono link-underline"
              >
                Repository ↗
              </a>
            )}
          </div>
        )}
      </Block>
    </section>
  );
}
