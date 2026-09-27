"use client";

import { useMotionValue, useMotionValueEvent, useScroll, type MotionValue } from "framer-motion";
import { useCallback, useEffect, useRef, type RefObject } from "react";

/**
 * Scroll progress (0 → 1) through a section, computed from window scroll.
 *
 * - "sticky": 0 when the section top hits the viewport top, 1 when its bottom
 *   reaches the viewport bottom (for pinned / sticky scenes).
 * - "view":   0 when the section enters from below, 1 when it leaves at the top.
 *
 * Deliberately avoids framer's target-based useScroll so values stay clamped
 * and consistent in every browser (no native ScrollTimeline edge cases).
 */
export function useSectionProgress(
  ref: RefObject<HTMLElement | null>,
  mode: "sticky" | "view" = "sticky",
): MotionValue<number> {
  const { scrollY } = useScroll();
  const progress = useMotionValue(0);
  const dims = useRef({ top: 0, height: 1, vh: 1 });

  const update = useCallback(
    (y: number) => {
      const { top, height, vh } = dims.current;
      const p = mode === "sticky" ? (y - top) / Math.max(1, height - vh) : (y + vh - top) / Math.max(1, height + vh);
      progress.set(Math.min(1, Math.max(0, p)));
    },
    [mode, progress],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      dims.current = { top: r.top + window.scrollY, height: el.offsetHeight, vh: window.innerHeight };
      update(window.scrollY);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [ref, update]);

  useMotionValueEvent(scrollY, "change", update);
  return progress;
}
