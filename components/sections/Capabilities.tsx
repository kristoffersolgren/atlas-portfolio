import { capabilities } from "@/data/skills";
import { Marquee } from "@/components/motion/Marquee";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Skills/stack as a paused-on-hover marquee. */
export function Capabilities() {
  return (
    <section className="py-section">
      <div className="container-page">
        <SectionLabel>Capabilities</SectionLabel>
      </div>
      <div className="mt-10 font-display">
        <Marquee items={capabilities} ariaLabel="Capabilities" />
      </div>
    </section>
  );
}
