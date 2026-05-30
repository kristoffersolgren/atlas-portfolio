"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { useEffect } from "react";
import { site } from "@/data/site";
import { EASE_OUT_EXPO, STAGGER } from "@/lib/motion";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

/** Fullscreen overlay menu: staggered links, Esc/scrim close, scroll lock. */
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-overlay flex flex-col bg-bg-elevated px-gutter pb-16 pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          initial={{ opacity: 0, y: "-2%" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-2%" }}
          transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
        >
          <nav className="mt-auto flex flex-col gap-2">
            {site.nav.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * STAGGER, ease: EASE_OUT_EXPO, duration: 0.6 }}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className="text-display text-3xl"
                >
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-2">
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="label-mono link-underline"
                onClick={onClose}
              >
                {s.label}
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
