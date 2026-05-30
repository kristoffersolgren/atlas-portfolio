"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { DUR, EASE_OUT_EXPO, VIEWPORT } from "@/lib/motion";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** Big display link to the next case study (wraps around for the last one). */
export function NextProject({ project }: { project: Project }) {
  return (
    <section className="border-t border-line">
      <Link href={`/work/${project.slug}`} className="group block">
        <div className="container-page py-section">
          <SectionLabel>Next Project</SectionLabel>
          <div className="mt-8 grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <motion.div
              className="md:col-span-7"
              data-reveal
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: DUR.slow, ease: EASE_OUT_EXPO }}
            >
              <h2 className="text-display text-4xl">{project.title}</h2>
              <p className="mt-4 max-w-measure text-lg text-muted">
                {project.tagline}
              </p>
              <span className="link-underline mt-6 inline-flex items-center gap-2 text-fg">
                View case study <ArrowRight size={18} />
              </span>
            </motion.div>

            <div className="md:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden rounded bg-surface">
                <Image
                  src={project.cover.src}
                  alt={project.cover.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  loading="lazy"
                  placeholder={project.cover.blurDataURL ? "blur" : "empty"}
                  blurDataURL={project.cover.blurDataURL}
                  className="object-cover transition-transform duration-slow ease-out-expo group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </section>
  );
}
