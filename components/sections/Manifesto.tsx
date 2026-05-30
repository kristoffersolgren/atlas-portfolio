import { WordReveal } from "@/components/motion/WordReveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** 1–2 sentence statement, revealed word-by-word on scroll. */
export function Manifesto() {
  return (
    <section className="container-page py-section">
      <div className="measure-wide">
        <SectionLabel>Manifesto</SectionLabel>
        <WordReveal
          as="p"
          className="text-display mt-8 text-2xl !max-w-none leading-snug md:text-3xl"
          text="I believe the best interfaces feel inevitable — calm, legible, and alive only where it counts. Motion should guide attention, never demand it."
        />
      </div>
    </section>
  );
}
