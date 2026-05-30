import { experienceSorted } from "@/data/experience";
import { formatRange, formatDuration } from "@/lib/format-date";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Condensed timeline — year in the left gutter, role/company/highlights right.
 * `limit` trims to the latest N roles for the home teaser; full list on /about.
 * `now` is injected so duration math stays SSR-stable.
 */
export function ExperienceTimeline({
  limit,
  now,
}: {
  limit?: number;
  now: Date;
}) {
  const roles = limit ? experienceSorted.slice(0, limit) : experienceSorted;

  return (
    <section id="experience" className="container-page py-section">
      <SectionLabel>Experience</SectionLabel>

      <div className="mt-12">
        {roles.map((role, i) => (
          <Reveal key={role.id} delay={(i % 2) * 0.05}>
            <div className="grid grid-cols-1 gap-4 border-t border-line py-8 md:grid-cols-12 md:gap-8">
              <div className="md:col-span-3">
                <span className="label-mono">{formatRange(role.start, role.end)}</span>
                <span className="label-mono mt-1 block text-faint">
                  {formatDuration(role.start, role.end, now)}
                </span>
              </div>

              <div className="md:col-span-9">
                <h3 className="text-xl text-fg-strong">
                  {role.role}
                  <span className="text-muted"> · {role.company}</span>
                </h3>
                {role.location && (
                  <span className="label-mono mt-1 block">{role.location}</span>
                )}
                <ul className="mt-4 space-y-1.5">
                  {role.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-base text-muted">
                      <span aria-hidden className="text-faint">
                        —
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
