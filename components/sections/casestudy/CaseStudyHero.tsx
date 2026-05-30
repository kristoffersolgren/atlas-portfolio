"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/data/projects";
import { Tag } from "@/components/ui/Tag";
import { Parallax } from "@/components/motion/Parallax";
import { DUR, EASE_OUT_EXPO } from "@/lib/motion";

/** Big title, tagline, meta grid, parallax cover. Handles missing optionals. */
export function CaseStudyHero({ project }: { project: Project }) {
  const meta: { label: string; value: string }[] = [
    { label: "Year", value: String(project.year) },
    { label: "Role", value: project.role },
    ...(project.client ? [{ label: "Client", value: project.client }] : []),
    { label: "Category", value: project.category },
  ];

  return (
    <section className="container-page pt-32 md:pt-40">
      <motion.p
        className="label-mono"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.base, ease: EASE_OUT_EXPO }}
      >
        {project.category} · {project.status}
      </motion.p>

      <h1 className="text-display mt-6 text-4xl">
        <span className="block overflow-hidden">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: DUR.slower, ease: EASE_OUT_EXPO, delay: 0.05 }}
          >
            {project.title}
          </motion.span>
        </span>
      </h1>

      <motion.p
        className="mt-6 max-w-measure-wide text-lg text-muted md:text-xl"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DUR.slow, ease: EASE_OUT_EXPO, delay: 0.2 }}
      >
        {project.tagline}
      </motion.p>

      <motion.dl
        className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-8 md:grid-cols-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: DUR.slow, delay: 0.3 }}
      >
        {meta.map((m) => (
          <div key={m.label}>
            <dt className="label-mono">{m.label}</dt>
            <dd className="mt-2 text-base text-fg">{m.value}</dd>
          </div>
        ))}
      </motion.dl>

      <div className="mt-16 overflow-hidden rounded">
        <div className="relative aspect-[16/10] bg-surface">
          <Parallax distance={50} className="h-full w-full">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              sizes="100vw"
              priority
              placeholder={project.cover.blurDataURL ? "blur" : "empty"}
              blurDataURL={project.cover.blurDataURL}
              className="scale-110 object-cover"
            />
          </Parallax>
        </div>
      </div>

      {project.tags.length > 0 && (
        <div className="mt-8 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      )}
    </section>
  );
}
