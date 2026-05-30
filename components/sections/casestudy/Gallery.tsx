"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import type { ImageAsset } from "@/data/projects";
import { DUR, EASE_OUT_EXPO, VIEWPORT } from "@/lib/motion";

function MediaFigure({ asset, index }: { asset: ImageAsset; index: number }) {
  return (
    <motion.figure
      data-reveal
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: DUR.slow, ease: EASE_OUT_EXPO }}
    >
      <div className="relative aspect-[4/3] overflow-hidden rounded bg-surface">
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          sizes="(max-width: 768px) 100vw, 80vw"
          loading="lazy"
          placeholder={asset.blurDataURL ? "blur" : "empty"}
          blurDataURL={asset.blurDataURL}
          className="object-cover"
        />
      </div>
      {asset.caption && (
        <figcaption className="label-mono mt-3">{asset.caption}</figcaption>
      )}
    </motion.figure>
  );
}

/** Stack of lazy, reveal-on-scroll media figures with varied captions. */
export function Gallery({ items }: { items: ImageAsset[] }) {
  if (!items.length) return null;
  return (
    <section className="container-page py-section">
      <div className="measure-wide flex flex-col gap-16 !max-w-[64rem]">
        {items.map((asset, i) => (
          <MediaFigure key={asset.src} asset={asset} index={i} />
        ))}
      </div>
    </section>
  );
}
