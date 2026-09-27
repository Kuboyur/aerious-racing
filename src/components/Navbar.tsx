"use client";

import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/data/site";
import { useScrollLock } from "@/lib/hooks";
import { useActiveSection } from "@/lib/useActiveSection";
import { Logo } from "./ui/Logo";
import { EASE } from "./ui/motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/" || pathname === "";
  const active = useActiveSection(isHome ? nav.map((n) => n.id) : []);
  const blogActive = pathname.startsWith("/blog");
  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (id: string) => (blogActive ? id === "blog" : active === id);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-vn px-4 py-3 font-mono text-xs uppercase tracking-widest text-white focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,height,backdrop-filter] duration-500 ${
          scrolled || open
            ? "h-16 border-b border-white/[0.08] bg-ink/75 backdrop-blur-xl"
            : "h-20 border-b border-transparent bg-transparent"
        }`}
      >
        <div className="container-x flex h-full items-center justify-between gap-6">
          <Link href="/#home" className="relative z-10 shrink-0" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
            <Logo compact={scrolled} />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {nav.slice(1).map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className={`relative block px-2.5 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] transition-colors 2xl:px-3.5 ${
                      isActive(item.id) ? "text-white" : "text-silver-dim hover:text-white"
                    }`}
                    aria-current={isActive(item.id) ? "true" : undefined}
                  >
                    {item.label}
                    {isActive(item.id) && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-2.5 -bottom-0.5 h-px bg-vn-bright shadow-[0_0_12px_rgba(255,59,47,0.9)]"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-silver-dim sm:flex xl:hidden 2xl:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-vn-bright shadow-[0_0_8px_#ff3b2f]" />
              VN · {site.season.split(" ")[0]}
            </span>
            <button
              type="button"
              className="relative z-10 flex h-11 w-11 items-center justify-center border border-white/15 xl:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((o) => !o)}
            >
              <span className="relative block h-3 w-5" aria-hidden>
                <span
                  className={`absolute left-0 top-0 h-px w-5 bg-white transition-transform duration-300 ${open ? "translate-y-1.5 rotate-45" : ""}`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px bg-white transition-all duration-300 ${open ? "w-5 -translate-y-1.5 -rotate-45" : "w-3"}`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink/95 pt-20 backdrop-blur-2xl xl:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-40 mask-radial" />
            <nav aria-label="Mobile" className="container-x relative flex-1 py-6">
              <ul className="flex flex-col">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.id}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.04, duration: 0.5, ease: EASE }}
                    className="border-b border-white/[0.07]"
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-baseline gap-4 py-3.5"
                    >
                      <span className="w-6 font-mono text-[10px] text-vn-bright">{String(i + 1).padStart(2, "0")}</span>
                      <span
                        className={`font-display text-[clamp(1.4rem,6vw,2.4rem)] font-semibold uppercase leading-none transition-colors ${
                          isActive(item.id) ? "text-white" : "text-silver-dim group-hover:text-white"
                        }`}
                      >
                        {item.label}
                      </span>
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              className="container-x relative flex flex-wrap items-center justify-between gap-4 border-t border-white/10 py-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <span className="hud">{site.tagline}</span>
              <ul className="flex flex-wrap gap-4">
                {site.socials.slice(0, 3).map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" className="hud hover:text-white">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
