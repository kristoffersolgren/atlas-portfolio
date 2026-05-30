"use client";

import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";
import { Clock } from "@/components/ui/Clock";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { AvailabilityBadge } from "@/components/ui/AvailabilityBadge";
import { MaskText } from "@/components/motion/MaskText";
import { ContactForm } from "@/components/sections/ContactForm";

/** Contact-merged footer: big display line, email, socials, clock, back-to-top. */
export function Footer() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="container-page py-section">
        <AvailabilityBadge />

        <MaskText
          as="h2"
          className="text-display mt-6 text-3xl md:text-4xl"
          lines={["Let’s build", "something quiet."]}
        />

        <div className="mt-10">
          <CopyEmail className="text-xl text-fg-strong md:text-2xl" />
        </div>

        <div className="mt-12 max-w-measure-wide">
          <ContactForm />
        </div>

        <div className="mt-16 flex flex-col gap-8 border-t border-line pt-8 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="label-mono link-underline"
              >
                {s.label} ↗
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <Clock />
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="label-mono inline-flex items-center gap-1.5 link-underline"
            >
              Back to top <ArrowUp size={14} />
            </button>
          </div>
        </div>

        <p className="label-mono mt-12 text-faint">
          © {site.name} — Designed & built with Next.js, Tailwind & Framer Motion.
        </p>
      </div>
    </footer>
  );
}
