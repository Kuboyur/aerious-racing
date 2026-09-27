"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { hudSections, site } from "@/data/site";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";
import { useActiveSection } from "@/lib/useActiveSection";
import { LogoMark } from "./ui/Logo";
import { EASE } from "./ui/motion";

/* ───────────────────────── Loader ───────────────────────── */

const BOOT = ["INITIALISING TELEMETRY", "CALIBRATING AERO MODEL", "LINK: VN ▸ WORLD", "SYSTEM ONLINE"];

/** Short intro sequence, shown once per browser session. */
export function Loader() {
  const [show, setShow] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("sr-intro") === "1";
      sessionStorage.setItem("sr-intro", "1");
    } catch {
      /* storage unavailable — just play the intro */
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) {
      setShow(false);
      return;
    }
    const timers = BOOT.map((_, i) => setTimeout(() => setStep(i), i * 320));
    timers.push(setTimeout(() => setShow(false), 1500));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center bg-ink"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.8, ease: EASE }}
          aria-hidden
        >
          <div className="grid-bg absolute inset-0 opacity-30 mask-radial" />
          <div className="relative flex w-[min(320px,80vw)] flex-col items-center gap-6">
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}>
              <LogoMark className="h-16 w-24" />
            </motion.div>
            <div className="font-display text-sm font-bold uppercase tracking-[0.4em] text-white">{site.nameUpper}</div>
            <div className="h-px w-full overflow-hidden bg-white/10">
              <motion.div
                className="h-full bg-vn-bright shadow-[0_0_12px_#ff3b2f]"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.35, ease: [0.7, 0, 0.2, 1] }}
              />
            </div>
            <div className="flex w-full justify-between hud">
              <span>{BOOT[step]}</span>
              <span className="text-vn-bright">{String(Math.round(((step + 1) / BOOT.length) * 100)).padStart(3, "0")}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ───────────────────────── Cursor ───────────────────────── */

/** Soft ring that trails the pointer on desktop and grows over interactive elements. */
export function Cursor() {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduce = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.3 });
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!fine || reduce) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      const t = e.target as HTMLElement | null;
      setHover(!!t?.closest?.("a, button, [data-cursor='hover'], input, textarea, select, label"));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [fine, reduce, x, y]);

  if (!fine || reduce) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[150] mix-blend-difference"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      <motion.div
        className="-translate-x-1/2 -translate-y-1/2 rounded-full border border-white"
        animate={{ width: hover ? 44 : 18, height: hover ? 44 : 18, opacity: hover ? 0.9 : 0.6 }}
        transition={{ duration: 0.25, ease: EASE }}
      />
    </motion.div>
  );
}

/* ───────────────────────── Racing HUD ───────────────────────── */

/** Subtle persistent HUD (desktop only), hidden on the hero and outside the home page. */
export function RacingHUD() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const active = useActiveSection(isHome ? hudSections.map((s) => s.id) : []);
  const idx = hudSections.findIndex((s) => s.id === active);
  const visible = isHome && idx > 0;
  const sec = hudSections[idx];

  return (
    <AnimatePresence>
      {visible && sec && (
        <motion.aside
          aria-hidden
          className="pointer-events-none fixed bottom-8 left-3 z-30 hidden lg:block"
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -12 }}
          transition={{ duration: 0.5, ease: EASE }}
        >
          {/* Vertical HUD that lives in the left gutter so it never covers content */}
          <div
            className="flex items-center gap-3 font-mono text-[9px] uppercase tracking-[0.24em] text-silver-dim"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-blink rounded-full bg-emerald-400" /> Online
            </span>
            <span className="h-6 w-px bg-white/20" />
            <span className="tabular-nums text-white">
              {String(idx + 1).padStart(2, "0")} / {String(hudSections.length).padStart(2, "0")}
            </span>
            <AnimatePresence mode="wait">
              <motion.span key={sec.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                {sec.label}
              </motion.span>
            </AnimatePresence>
            <span className="h-6 w-px bg-white/20" />
            <span className="text-white">
              SR <span className="text-vn-bright">VN</span>
            </span>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

/** Scroll progress line at the very top of the page. */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const h = document.documentElement.scrollHeight - window.innerHeight;
        setP(h > 0 ? window.scrollY / h : 0);
      });
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div
        className="h-full origin-left bg-gradient-to-r from-vn-deep via-vn to-vn-bright"
        style={{ transform: `scaleX(${p})` }}
      />
    </div>
  );
}
