"use client";

import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import { cn } from "@/lib/cn";
import { EASE_OUT_EXPO } from "@/lib/motion";
import { MobileMenu } from "@/components/layout/MobileMenu";

/**
 * Sticky minimal nav. Hides on scroll-down, shows on scroll-up, and gains a
 * blurred background once scrolled past the hero.
 */
export function Header() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 24);
    setHidden(y > prev && y > 240 && !menuOpen);
  });

  return (
    <>
      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-nav transition-colors duration-base",
          scrolled && !menuOpen
            ? "bg-bg/80 backdrop-blur-md"
            : "bg-transparent"
        )}
        initial={{ y: 0 }}
        animate={{ y: hidden ? "-100%" : 0 }}
        transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
      >
        <div className="container-page flex h-16 items-center justify-between">
          <Link
            href="/"
            className="font-display text-lg tracking-tight text-fg-strong"
            aria-label={`${site.name} — home`}
          >
            {site.name}
            <sup className="ml-0.5 font-mono text-[0.6rem] text-muted">
              ©
            </sup>
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {site.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={pathname.startsWith(item.href) ? "page" : undefined}
                className={cn(
                  "label-mono link-underline",
                  pathname.startsWith(item.href) && "text-fg"
                )}
              >
                {item.label}
              </Link>
            ))}
            <a href={`mailto:${site.email}`} className="btn btn-ghost">
              Contact
            </a>
          </nav>

          <button
            type="button"
            className="md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
