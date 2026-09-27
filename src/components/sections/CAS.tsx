"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { casProjects, pillars, type Pillar } from "@/data/cas";
import { impactStatIds, stats } from "@/data/stats";
import { MediaFrame, PlaceholderHint } from "../ui/Media";
import { Counter, EASE, Reveal, SectionHeader, TextReveal } from "../ui/motion";

export function CASSection() {
  const [pillar, setPillar] = useState<Pillar | null>(null);
  const [open, setOpen] = useState<string | null>(casProjects[0].id);
  const projects = pillar ? casProjects.filter((p) => p.pillars.includes(pillar)) : casProjects;

  return (
    <section id="cas" aria-labelledby="cas-title" className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_80%_10%,rgba(201,164,76,0.08),transparent_50%)]" />
      <div className="container-x relative">
        <SectionHeader
          index="08"
          eyebrow="CAS & Community"
          title="Engineering impact"
          titleId="cas-title"
          lead={
            <>
              <span className="text-white">Our finish line isn’t only the racetrack.</span> F1 in Schools is our vehicle for
              Creativity, Activity and Service — every stage of the season is a chance to build something, do something
              and give something back.
            </>
          }
        />

        {/* Pillars */}
        <div className="mt-16 grid gap-4 md:grid-cols-3" role="group" aria-label="Filter projects by CAS strand">
          {pillars.map((p, i) => {
            const on = pillar === p.id;
            return (
              <Reveal key={p.id} delay={i * 0.1}>
                <button
                  type="button"
                  onClick={() => setPillar(on ? null : p.id)}
                  aria-pressed={on}
                  className={`group relative h-full w-full overflow-hidden border p-7 text-left transition-colors duration-500 sm:p-9 ${
                    on ? "border-gold/60 bg-gold/[0.06]" : "border-white/[0.08] bg-ink-800/50 hover:border-white/25"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute -bottom-10 -right-2 font-display text-[11rem] font-bold leading-none transition-all duration-700 ${
                      on ? "text-gold/20" : "text-outline group-hover:-translate-y-2"
                    }`}
                  >
                    {p.letter}
                  </span>
                  <span className="relative flex items-center justify-between hud">
                    <span className={on ? "text-gold" : ""}>0{i + 1} · Strand</span>
                    <span>{on ? "Filtering ✓" : "Filter projects"}</span>
                  </span>
                  <span className="relative mt-14 block font-display text-3xl font-bold uppercase text-white sm:text-4xl">{p.title}</span>
                  <span className="relative mt-4 block max-w-sm text-sm leading-relaxed text-silver">{p.body}</span>
                  <span className="relative mt-6 flex flex-wrap gap-2">
                    {p.examples.map((e) => (
                      <span key={e} className="chip !py-1 !text-[9px]">
                        {e}
                      </span>
                    ))}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>

        {/* Impact timeline */}
        <div className="mt-20 grid gap-10 lg:grid-cols-[320px_1fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h3 className="font-display text-2xl font-bold uppercase">Impact timeline</h3>
            <p className="mt-3 text-sm text-silver">
              Every community project, documented with what we did, what changed and what we learned.
            </p>
            <p className="mt-5 hud" aria-live="polite">
              Showing {projects.length} / {casProjects.length}
              {pillar ? ` · ${pillar}` : ""}
            </p>
            {casProjects.some((p) => p.placeholder) && (
              <PlaceholderHint className="mt-4">Edit src/data/cas.ts</PlaceholderHint>
            )}
          </div>

          <ol className="relative border-l border-white/10">
            <AnimatePresence initial={false}>
              {projects.map((p) => {
                const isOpen = open === p.id;
                return (
                  <motion.li
                    key={p.id}
                    layout
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className="relative pb-3 pl-6 sm:pl-10"
                  >
                    <span
                      aria-hidden
                      className={`absolute -left-[5px] top-7 h-[9px] w-[9px] rotate-45 border transition-colors ${
                        isOpen ? "border-gold bg-gold shadow-[0_0_12px_rgba(201,164,76,0.8)]" : "border-white/30 bg-ink"
                      }`}
                    />
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : p.id)}
                      aria-expanded={isOpen}
                      aria-controls={`cas-${p.id}`}
                      className="flex w-full items-start justify-between gap-4 border-b border-white/[0.08] py-5 text-left"
                    >
                      <span>
                        <span className="hud">{p.date}</span>
                        <span className="mt-2 block font-display text-xl font-semibold uppercase text-white sm:text-2xl">{p.title}</span>
                        <span className="mt-2 flex flex-wrap gap-2">
                          {p.pillars.map((pl) => (
                            <span key={pl} className="font-mono text-[9px] uppercase tracking-[0.2em] text-gold/80">
                              {pl}
                            </span>
                          ))}
                        </span>
                      </span>
                      <span aria-hidden className={`mt-6 text-xl text-silver transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                        +
                      </span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`cas-${p.id}`}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="overflow-hidden"
                        >
                          <div className="grid gap-6 py-6 md:grid-cols-[1fr_1.1fr]">
                            <div className="space-y-2">
                              {p.photos.map((ph) => (
                                <MediaFrame key={ph.expected} src={ph.src} expected={ph.expected} alt={ph.alt} ratio="aspect-[4/3]" tone="gold" />
                              ))}
                            </div>
                            <dl className="space-y-5 text-sm">
                              <div>
                                <dt className="hud">What we did</dt>
                                <dd className="mt-2 leading-relaxed text-silver-light">{p.description}</dd>
                              </div>
                              <div>
                                <dt className="hud">Impact</dt>
                                <dd className="mt-2 leading-relaxed text-white">{p.impact}</dd>
                              </div>
                              <div>
                                <dt className="hud">Lessons learned</dt>
                                <dd className="mt-2 leading-relaxed text-silver">{p.lessons}</dd>
                              </div>
                            </dl>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.li>
                );
              })}
            </AnimatePresence>
          </ol>
        </div>

        {/* Quote */}
        <figure className="relative mt-28 border-y border-white/[0.08] py-16 text-center sm:mt-36 sm:py-24">
          <span aria-hidden className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 bg-ink px-4 font-display text-5xl text-vn-bright">
            “
          </span>
          <TextReveal
            as="p"
            text="The fastest car means little if the journey doesn’t move anyone else forward."
            className="mx-auto max-w-5xl font-display text-[clamp(1.6rem,4.4vw,3.8rem)] font-semibold leading-[1.1] text-white"
            stagger={0.035}
          />
          <figcaption className="mt-8 hud">Serious Racing · CAS commitment</figcaption>
        </figure>
      </div>
    </section>
  );
}

export function ImpactStats() {
  return (
    <section id="impact" aria-labelledby="impact-title" className="relative overflow-hidden bg-ink-900 py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 mask-radial" />
      <div className="container-x relative">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeader index="09" eyebrow="Telemetry" title="Our impact" titleId="impact-title" />
          <span className="hud">Live season data · updated by the team</span>
        </div>
        <div className="mt-14 grid grid-cols-2 border-l border-t border-white/[0.08] lg:grid-cols-4">
          {impactStatIds.map((id, i) => {
            const s = stats[id];
            return (
              <Reveal key={id} delay={i * 0.1} className="group relative border-b border-r border-white/[0.08] p-5 sm:p-8">
                <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-vn-bright transition-transform duration-700 group-hover:scale-x-100" />
                <div className="hud">{String(i + 1).padStart(2, "0")}</div>
                <div className="mt-8 whitespace-nowrap font-display text-[clamp(2rem,4.6vw,4.25rem)] font-bold leading-none text-white">
                  <Counter value={s.value} duration={2.4} />
                  <span className="text-vn-bright">{s.suffix}</span>
                </div>
                <div className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-silver-light">{s.label}</div>
                {s.detail && <p className="mt-2 hidden text-sm text-silver-dim sm:block">{s.detail}</p>}
                {s.placeholder && <PlaceholderHint className="mt-4">Placeholder value</PlaceholderHint>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
