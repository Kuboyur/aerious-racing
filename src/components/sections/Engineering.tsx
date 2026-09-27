"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { engineeringSteps, type EngineeringStep } from "@/data/content";
import { useReducedMotion } from "@/lib/hooks";
import { CarSVG } from "../ui/CarSVG";
import { MediaFrame } from "../ui/Media";
import { EASE, Reveal, SectionHeader } from "../ui/motion";

export function EngineeringSection() {
  const [activeId, setActiveId] = useState("cad");
  const idx = engineeringSteps.findIndex((s) => s.id === activeId);
  const step = engineeringSteps[idx];

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft" && e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
    const next = engineeringSteps[(idx + dir + engineeringSteps.length) % engineeringSteps.length];
    setActiveId(next.id);
    document.getElementById(`eng-tab-${next.id}`)?.focus();
  };

  return (
    <section id="engineering" aria-labelledby="engineering-title" className="relative overflow-hidden py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-25" />
      <div className="container-x relative">
        <SectionHeader
          index="06"
          eyebrow="Engineering"
          title="Engineered with purpose."
          titleId="engineering-title"
          lead="Seven stages, one loop. Every component moves through the same process — and nothing reaches the race car unless the data says it should."
        />

        {/* Workflow pipeline */}
        <Reveal className="mt-16">
          <div role="tablist" aria-label="Engineering workflow" onKeyDown={onKey} className="relative grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7 lg:gap-0">
            <div aria-hidden className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/10 lg:block" />
            <motion.div
              aria-hidden
              className="absolute left-0 top-[27px] hidden h-px bg-vn-bright shadow-[0_0_10px_#ff3b2f] lg:block"
              animate={{ width: `${((idx + 0.5) / engineeringSteps.length) * 100}%` }}
              transition={{ duration: 0.6, ease: EASE }}
            />
            {engineeringSteps.map((s, i) => {
              const on = s.id === activeId;
              const done = i < idx;
              return (
                <button
                  key={s.id}
                  id={`eng-tab-${s.id}`}
                  role="tab"
                  type="button"
                  aria-selected={on}
                  aria-controls="eng-panel"
                  tabIndex={on ? 0 : -1}
                  onClick={() => setActiveId(s.id)}
                  className={`group relative flex items-center gap-3 border p-3 text-left transition-colors lg:flex-col lg:items-start lg:border-0 lg:p-0 lg:pr-4 ${
                    on ? "border-vn-bright/60 bg-vn/10" : "border-white/[0.08]"
                  }`}
                >
                  <span
                    className={`relative z-10 flex h-10 w-10 shrink-0 lg:h-[54px] lg:w-[54px] items-center justify-center border font-mono text-xs transition-all duration-500 ${
                      on
                        ? "border-vn-bright bg-vn text-white shadow-[0_0_24px_rgba(255,59,47,0.5)]"
                        : done
                          ? "border-vn-bright/60 bg-ink text-vn-bright"
                          : "border-white/15 bg-ink text-silver-dim group-hover:border-white/40 group-hover:text-white"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="lg:mt-4">
                    <span className={`block font-display text-xs font-semibold uppercase sm:text-sm ${on ? "text-white" : "text-silver"}`}>{s.title}</span>
                    <span className="hidden text-[11px] text-silver-dim lg:block">{s.output}</span>
                  </span>
                  {i < engineeringSteps.length - 1 && (
                    <span aria-hidden className="absolute -right-1 top-[21px] hidden font-mono text-xs text-white/20 lg:right-3 lg:block">
                      →
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Presentation viewer */}
        <div id="eng-panel" role="tabpanel" aria-labelledby={`eng-tab-${step.id}`} className="mt-10 border border-white/[0.08] bg-ink-900/80">
          <div className="flex items-center justify-between border-b border-white/[0.08] px-5 py-3 hud">
            <span>
              SR // ENG-{String(idx + 1).padStart(2, "0")} · {step.title}
            </span>
            <span className="hidden sm:inline">Serious Racing Engineering</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.div
              key={step.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="grid lg:grid-cols-[1.25fr_1fr]"
            >
              <div className="relative border-b border-white/[0.08] lg:border-b-0 lg:border-r">
                <StepVisual step={step} />
              </div>
              <div className="flex flex-col p-6 sm:p-10">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vn-bright">{step.kicker}</span>
                <h3 className="mt-3 text-4xl font-bold uppercase sm:text-5xl">{step.title}</h3>
                <p className="mt-5 leading-relaxed text-silver">{step.body}</p>
                <div className="mt-8 grid grid-cols-2 gap-6 border-t border-white/[0.08] pt-6">
                  <div>
                    <div className="hud">Methods</div>
                    <ul className="mt-3 space-y-1.5 text-sm text-silver-light">
                      {step.tools.map((t) => (
                        <li key={t} className="flex items-center gap-2">
                          <span className="h-1 w-1 bg-vn-bright" aria-hidden /> {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="hud">Output</div>
                    <p className="mt-3 text-sm text-white">{step.output}</p>
                  </div>
                </div>
                <div className="mt-auto flex gap-2 pt-8">
                  <button
                    type="button"
                    className="btn-ghost !min-h-[44px] !px-4"
                    onClick={() => setActiveId(engineeringSteps[(idx - 1 + engineeringSteps.length) % engineeringSteps.length].id)}
                    aria-label="Previous stage"
                  >
                    ←
                  </button>
                  <button
                    type="button"
                    className="btn-ghost !min-h-[44px] flex-1"
                    onClick={() => setActiveId(engineeringSteps[(idx + 1) % engineeringSteps.length].id)}
                  >
                    Next: {engineeringSteps[(idx + 1) % engineeringSteps.length].title} →
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Media strip */}
        <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {[
            { label: "CAD", expected: "/images/engineering/cad-02.jpg", alt: "CAD screenshot" },
            { label: "CFD", expected: "/images/engineering/cfd-02.jpg", alt: "CFD screenshot" },
            { label: "Prototype", expected: "/images/engineering/prototype-02.jpg", alt: "Prototype photo" },
            { label: "Manufacturing", expected: "/images/engineering/manufacturing-02.jpg", alt: "Manufacturing photo" },
          ].map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08}>
              <MediaFrame expected={m.expected} alt={m.alt} label={`${m.label} // IMG`} ratio="aspect-[4/3]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function StepVisual({ step }: { step: EngineeringStep }) {
  const reduce = useReducedMotion();
  if (step.image || step.visual === "photo") {
    return (
      <MediaFrame
        src={step.image}
        expected={step.expected}
        alt={`${step.title} — Serious Racing engineering`}
        label={`${step.title} // IMG`}
        ratio="aspect-[16/10]"
        className="!border-0"
        tone="red"
      />
    );
  }
  return (
    <div className="relative aspect-[16/10] overflow-hidden bg-ink">
      <div className="absolute inset-0 grid-bg-fine" />
      <div className="absolute left-4 top-4 hud">{step.visual === "wire" ? "CAD // WIREFRAME" : step.visual === "cfd" ? "CFD // VELOCITY" : "RENDER // V2"}</div>
      <div className="absolute inset-0 flex items-center justify-center p-6 sm:p-12">
        <div className="relative w-full">
          {step.visual === "wire" ? <CarSVG variant="wire" className="h-auto w-full" /> : <CarSVG className="h-auto w-full" />}
          {step.visual === "cfd" && <Streamlines animate={!reduce} />}
        </div>
      </div>
      {step.visual === "cfd" && (
        <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 hud">
          <span>0 m/s</span>
          <span className="h-1.5 flex-1 bg-gradient-to-r from-[#1b3a8a] via-[#e9ebef] to-vn-bright" />
          <span>25 m/s</span>
        </div>
      )}
    </div>
  );
}

function Streamlines({ animate }: { animate: boolean }) {
  const lines = Array.from({ length: 11 }, (_, i) => i);
  return (
    <svg viewBox="0 0 1000 380" className="absolute inset-0 h-full w-full" aria-hidden fill="none">
      <defs>
        <linearGradient id="sl" x1="0" x2="1">
          <stop offset="0" stopColor="#3b6fd8" stopOpacity="0.2" />
          <stop offset="0.45" stopColor="#e9ebef" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ff3b2f" stopOpacity="0.5" />
        </linearGradient>
      </defs>
      {lines.map((i) => {
        const y = 60 + i * 26;
        const bend = y < 230 ? -(230 - y) * 0.35 - 30 : (y - 230) * 0.2 + 20;
        return (
          <path
            key={i}
            d={`M-20 ${y} C 200 ${y} 300 ${y + bend} 520 ${y + bend * 0.9} S 900 ${y + bend * 0.2} 1040 ${y + 10}`}
            stroke="url(#sl)"
            strokeWidth="1.2"
            strokeDasharray="10 14"
          >
            {animate && <animate attributeName="stroke-dashoffset" from="0" to="-240" dur={`${1.6 + (i % 3) * 0.3}s`} repeatCount="indefinite" />}
          </path>
        );
      })}
    </svg>
  );
}
