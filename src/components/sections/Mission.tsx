"use client";

import { motion, useMotionTemplate, useMotionValue, useTransform } from "framer-motion";
import { useRef } from "react";
import { missionCards, whyStory } from "@/data/content";
import { useReducedMotion } from "@/lib/hooks";
import { useSectionProgress } from "@/lib/useSectionProgress";
import { Reveal, SectionHeader } from "../ui/motion";

const ICONS: Record<string, React.ReactNode> = {
  engineer: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-10 w-10" aria-hidden>
      <circle cx="24" cy="24" r="9" />
      <path d="M24 6v6M24 36v6M6 24h6M36 24h6M11 11l4 4M33 33l4 4M11 37l4-4M33 15l4-4" />
      <circle cx="24" cy="24" r="2.5" fill="currentColor" />
    </svg>
  ),
  create: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-10 w-10" aria-hidden>
      <path d="M8 40L30 18M30 18l6-10 4 4-10 6" />
      <path d="M14 8l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
      <path d="M36 30l1.5 3.5L41 35l-3.5 1.5L36 40l-1.5-3.5L31 35l3.5-1.5z" />
    </svg>
  ),
  impact: (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.2" className="h-10 w-10" aria-hidden>
      <circle cx="24" cy="24" r="4" />
      <circle cx="24" cy="24" r="11" strokeDasharray="2 3" />
      <circle cx="24" cy="24" r="18" />
      <path d="M24 2v6M24 40v6M2 24h6M40 24h6" />
    </svg>
  ),
};

export function MissionSection() {
  return (
    <section id="story" aria-labelledby="mission-title" className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40 mask-fade-b" />
      <div className="container-x relative">
        <div className="grid gap-14 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeader index="01" eyebrow="Our mission" title="More than a race" titleId="mission-title" />
          <Reveal delay={0.1}>
            <p className="max-w-xl text-lg leading-relaxed text-silver">
              Serious Racing exists to combine <span className="text-white">engineering</span>,{" "}
              <span className="text-white">creativity</span>, <span className="text-white">entrepreneurship</span> and{" "}
              <span className="text-white">community impact</span> — and to prove that a student team from Vietnam can do
              all four at a professional standard.
            </p>
          </Reveal>
        </div>

        <Reveal className="relative mt-16 sm:mt-28">
          <figure className="relative border-l-2 border-vn pl-6 sm:pl-10">
            <blockquote className="font-display text-[clamp(1.5rem,3.6vw,3.25rem)] font-semibold leading-[1.1] text-white">
              “We aren’t building a car just to make it fast. We’re building a team capable of making{" "}
              <span className="text-vn-bright">ideas move</span>.”
            </blockquote>
          </figure>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:mt-24 md:grid-cols-3">
          {missionCards.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.12}>
              <TiltCard>
                <div className="flex items-start justify-between">
                  <span className="text-silver transition-colors duration-500 group-hover:text-vn-bright">{ICONS[c.id]}</span>
                  <span className="font-mono text-[11px] text-silver-dim">{c.index}</span>
                </div>
                <h3 className="mt-10 text-3xl font-bold uppercase sm:mt-16 sm:text-4xl">{c.title}</h3>
                <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-vn-bright">{c.tagline}</p>
                <p className="mt-6 text-sm leading-relaxed text-silver">{c.body}</p>
                <div className="mt-8 h-px w-full origin-left scale-x-[0.15] bg-gradient-to-r from-vn-bright to-transparent transition-transform duration-700 group-hover:scale-x-100" />
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Card with a spotlight that follows the pointer and a subtle 3D tilt. */
function TiltCard({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(50);
  const my = useMotionValue(50);
  const rx = useTransform(my, [0, 100], [5, -5]);
  const ry = useTransform(mx, [0, 100], [-5, 5]);
  const bg = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(255,59,47,0.14), transparent 60%)`;

  return (
    <motion.div
      tabIndex={0}
      onPointerMove={(e) => {
        if (reduce || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
      onPointerLeave={() => {
        mx.set(50);
        my.set(50);
      }}
      style={reduce ? undefined : { rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="group relative h-full overflow-hidden border border-white/[0.08] bg-ink-800/60 p-7 transition-colors duration-500 hover:border-white/20 focus-visible:border-vn sm:p-9"
    >
      <motion.div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: bg }} />
      <div className="relative">{children}</div>
    </motion.div>
  );
}

/* ───────────────────────── Why Serious Racing ───────────────────────── */

export function WhySection() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const p = useSectionProgress(ref, "view");
  const x1 = useTransform(p, [0, 1], ["5%", "-35%"]);
  const x2 = useTransform(p, [0, 1], ["-35%", "5%"]);

  return (
    <section ref={ref} aria-labelledby="why-title" className="relative overflow-hidden border-y border-white/[0.06] bg-ink-900 py-28 sm:py-40">
      {/* Oversized scrolling type */}
      <div aria-hidden className="pointer-events-none absolute inset-0 flex flex-col justify-between py-10 opacity-[0.9]">
        <motion.div style={reduce ? undefined : { x: x1 }} className="whitespace-nowrap font-display text-[20vw] font-bold uppercase leading-none text-outline">
          Serious · Serious · Serious
        </motion.div>
        <motion.div style={reduce ? undefined : { x: x2 }} className="whitespace-nowrap font-display text-[20vw] font-bold uppercase leading-none text-outline">
          Racing · Racing · Racing
        </motion.div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,5,6,0.4),#08080a_75%)]" />

      <div className="container-x relative">
        <Reveal className="mb-10 flex items-center gap-4">
          <span className="font-mono text-[11px] tracking-[0.2em] text-vn-bright">02</span>
          <span className="h-px w-10 bg-white/25" />
          <span className="eyebrow">Why Serious Racing?</span>
        </Reveal>

        <h2 id="why-title" className="sr-only">
          Why Serious Racing?
        </h2>

        <Reveal>
          <p className="max-w-4xl font-display text-[clamp(1.6rem,4vw,3.4rem)] font-semibold leading-[1.08] text-white">
            {whyStory.lead}
          </p>
        </Reveal>

        <ul className="mt-14 space-y-3 sm:mt-20">
          {whyStory.lines.map((line, i) => (
            <Reveal as="li" key={line} delay={i * 0.12} className="group flex items-baseline gap-5 border-b border-white/[0.08] pb-4">
              <span className="font-mono text-[11px] text-vn-bright">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-display text-[clamp(1.15rem,2.8vw,2.4rem)] font-medium uppercase leading-tight text-silver transition-colors duration-500 group-hover:text-white">
                {line.replace(" seriously.", "")} <span className="text-vn-bright">seriously.</span>
              </span>
            </Reveal>
          ))}
        </ul>

        <div className="mt-20 grid gap-10 sm:mt-28 lg:grid-cols-2 lg:items-end">
          <Reveal>
            <p className="font-display text-[clamp(1.4rem,3vw,2.5rem)] font-semibold leading-[1.1] text-silver-dim">
              {whyStory.turn}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="text-metal font-display text-[clamp(1.8rem,4.2vw,3.8rem)] font-bold uppercase leading-[0.98]">
              {whyStory.close}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
