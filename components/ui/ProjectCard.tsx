"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Tag } from "@/components/ui/Tag";
import { DUR, EASE_OUT_EXPO, VIEWPORT } from "@/lib/motion";

/**
 * Featured / index work-grid card: cover (next/image, lazy + blur), title,
 * tagline, year • role meta, tags. Consistent 16:10 ratio via object-cover.
 */
export function ProjectCard({
  project,
  index = 0,
  priority = false,
}: {
  project: Project;
  index?: number;
  priority?: boolean;
}) {
  return (
    <motion.article
      data-reveal
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DUR.slow, ease: EASE_OUT_EXPO, delay: (index % 2) * 0.08 }}
    >
      <Link
        href={`/work/${project.slug}`}
        className="group block focus-visible:outline-none"
        aria-label={`${project.title} — ${project.tagline}`}
      >
        <div className="relative aspect-[16/10] overflow-hidden rounded bg-surface">
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            placeholder={project.cover.blurDataURL ? "blur" : "empty"}
            blurDataURL={project.cover.blurDataURL}
            priority={priority}
            loading={priority ? undefined : "lazy"}
            className="object-cover transition-transform duration-slow ease-out-expo will-change-transform group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-0 bg-bg/0 transition-colors duration-base group-hover:bg-bg/10" />
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl text-fg-strong">{project.title}</h3>
            <p className="mt-1 max-w-none text-base text-muted">{project.tagline}</p>
          </div>
          <span
            aria-hidden
            className="mt-1 shrink-0 translate-y-1 text-muted opacity-0 transition-all duration-base ease-out-expo group-hover:translate-y-0 group-hover:text-fg group-hover:opacity-100"
          >
            <ArrowUpRight size={22} />
          </span>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <span className="label-mono">
            {project.year} · {project.role}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </Link>
    </motion.article>
  );
}
