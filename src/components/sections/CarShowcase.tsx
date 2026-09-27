"use client";

import { AnimatePresence, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { car, hotspots, results, specs } from "@/data/car";
import { useReducedMotion } from "@/lib/hooks";
import { CarOutline, CarSVG } from "../ui/CarSVG";
import { PlaceholderHint } from "../ui/Media";
import { Counter, EASE } from "../ui/motion";

/**
 * Reveal sequence (like a launch-event unveil):
 * 0 black → 1 grid → 2 data → 3 outline → 4 silhouette → 5 car → 6 annotations → 7 specs
 */
const TIMING = [0, 150, 650, 1200, 2400, 3000, 3600, 4000];

const DATA_LINES = [
  "> LOAD MODEL ............ SR-01.STEP",
  "> MESH .................. 4.2M CELLS",
  "> INLET VELOCITY ........ 20.0 M/S",
  "> SOLVER ................ CONVERGED",
  "> STATUS ................ UNVEIL",
];

export function CarShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  const reduce = useReducedMotion();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState<string>(hotspots[0].id);
  const spot = hotspots.find((h) => h.id === active)!;

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setStage(7);
      return;
    }
    const timers = TIMING.map((t, i) => setTimeout(() => setStage((s) => Math.max(s, i)), t));
    return () => timers.forEach(clearTimeout);
  }, [inView, reduce]);

  return (
    <section id="car" aria-labelledby="car-title" className="relative overflow-hidden bg-black py-28 sm:py-36">
      {/* 1 — technical grid */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: stage >= 1 ? 1 : 0 }}
        transition={{ duration: 1.2 }}
      >
        <div className="absolute inset-0 grid-bg mask-radial" />
        <div className="absolute inset-0 grid-bg-fine mask-radial opacity-50" />
        {!reduce && stage >= 1 && stage < 6 && (
          <div className="animate-scan absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-transparent via-vn-bright/[0.06] to-transparent" />
        )}
      </motion.div>

      <div className="container-x relative">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <motion.div
              className="mb-6 flex items-center gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: stage >= 1 ? 1 : 0 }}
            >
              <span className="font-mono text-[11px] tracking-[0.2em] text-vn-bright">05</span>
              <span className="h-px w-10 bg-white/25" />
              <span className="eyebrow">The car</span>
            </motion.div>
            <h2 id="car-title" className="overflow-hidden text-[clamp(2.6rem,9vw,8rem)] font-bold uppercase leading-[0.9]">
              <motion.span
                className="block"
                initial={{ y: "100%" }}
                animate={{ y: stage >= 2 ? "0%" : "100%" }}
                transition={{ duration: 1, ease: EASE }}
              >
                The Machine
              </motion.span>
            </h2>
          </div>
          <motion.div
            className="ml-auto text-right"
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 5 ? 1 : 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="hud">Designation</div>
            <div className="font-display text-3xl font-bold text-white sm:text-4xl">{car.name}</div>
            {car.placeholder && <PlaceholderHint className="mt-2">Car name in src/data/car.ts</PlaceholderHint>}
          </motion.div>
        </div>

        {/* Stage */}
        <div ref={ref} className="relative mt-10 sm:mt-14">
          {/* 2 — data lines */}
          <div aria-hidden className="mb-4 min-h-[88px] font-mono text-[10px] leading-[1.7] tracking-[0.12em] text-silver-dim sm:text-[11px] lg:absolute lg:left-0 lg:top-0 lg:mb-0">
            {DATA_LINES.map((l, i) => (
              <motion.div
                key={l}
                initial={{ opacity: 0, x: -8 }}
                animate={stage >= 2 ? { opacity: stage >= 6 ? 0.5 : 1, x: 0 } : {}}
                transition={{ delay: i * 0.11, duration: 0.3 }}
                className={i === DATA_LINES.length - 1 ? "text-vn-bright" : ""}
              >
                {l}
              </motion.div>
            ))}
          </div>

          <div className="relative mx-auto max-w-[1200px] lg:pt-[9%]">
            <div className="relative">
              {/* 3 — outline */}
              <div className={`absolute inset-0 transition-opacity duration-1000 ${stage >= 5 ? "opacity-0" : "opacity-100"}`}>
                <CarOutline drawn={stage >= 3} className="h-full w-full" />
              </div>
              {/* 4/5 — silhouette to full */}
              <div
                className="relative transition-[opacity,filter] duration-[1400ms] ease-out"
                style={{
                  opacity: stage >= 4 ? 1 : 0,
                  filter: stage >= 5 ? "brightness(1)" : "brightness(0.06)",
                }}
              >
                <CarSVG className="h-auto w-full" />
              </div>
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-x-[5%] bottom-[4%] h-[18%] bg-[radial-gradient(ellipse_at_center,rgba(218,37,29,0.45),transparent_70%)] blur-2xl"
                initial={{ opacity: 0 }}
                animate={{ opacity: stage >= 5 ? 1 : 0 }}
                transition={{ duration: 1.5 }}
              />

              {/* 6 — hotspots */}
              {hotspots.map((h, i) => (
                <motion.button
                  key={h.id}
                  type="button"
                  onClick={() => setActive(h.id)}
                  aria-pressed={active === h.id}
                  aria-label={`Show ${h.label} details`}
                  initial={{ opacity: 0, scale: 0.4 }}
                  animate={stage >= 6 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
                  transition={{ delay: i * 0.07, duration: 0.4 }}
                  className={`group absolute z-10 -translate-x-1/2 -translate-y-1/2 p-2.5 ${active === h.id ? "" : "hidden sm:block"}`}
                  style={{ left: `${h.x}%`, top: `${h.y}%` }}
                  tabIndex={stage >= 6 ? 0 : -1}
                >
                  <span className="relative flex h-5 w-5 items-center justify-center sm:h-6 sm:w-6">
                    {active !== h.id && !reduce && (
                      <span className="animate-pulse-ring absolute inset-0 rounded-full border border-vn-bright/70" />
                    )}
                    <span
                      className={`absolute inset-0 rounded-full border transition-colors ${
                        active === h.id ? "border-white bg-vn-bright" : "border-white/70 bg-black/60 group-hover:bg-vn"
                      }`}
                    />
                    <span className="relative h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  <span className="pointer-events-none absolute left-1/2 top-full hidden -translate-x-1/2 whitespace-nowrap pt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-white opacity-0 transition-opacity group-hover:opacity-100 md:block">
                    {h.label}
                  </span>
                </motion.button>
              ))}
            </div>

            {/* Glass technical panel — floats over the empty space above the nose on desktop */}
            <AnimatePresence mode="wait">
              {stage >= 6 && (
                <motion.div
                  key={spot.id}
                  initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -8, filter: "blur(6px)" }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="glass relative mt-6 p-6 sm:p-7 lg:absolute lg:right-auto lg:top-[-4%] lg:left-[26%] lg:mt-0 lg:w-[380px]"
                  aria-live="polite"
                >
                  <div className="flex items-center justify-between hud">
                    <span className="text-vn-bright">{spot.label}</span>
                    <span>
                      {String(hotspots.indexOf(spot) + 1).padStart(2, "0")} / {String(hotspots.length).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold uppercase">{spot.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-silver">{spot.body}</p>
                  <dl className="mt-5 grid grid-cols-2 gap-px bg-white/10">
                    {spot.metrics.map((m) => (
                      <div key={m.label} className="bg-ink-900/90 p-3">
                        <dt className="hud !text-[9px]">{m.label}</dt>
                        <dd className="mt-1 font-mono text-sm text-white">{m.value}</dd>
                      </div>
                    ))}
                  </dl>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Hotspot selector (touch & keyboard friendly) */}
          <motion.div
            className="mt-6 flex flex-wrap gap-2 lg:mt-10 lg:justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: stage >= 6 ? 1 : 0 }}
            role="group"
            aria-label="Car components"
          >
            {hotspots.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => setActive(h.id)}
                aria-pressed={active === h.id}
                tabIndex={stage >= 6 ? 0 : -1}
                className={`chip min-h-[40px] transition-colors ${
                  active === h.id ? "border-vn-bright bg-vn/20 text-white" : "hover:border-white/30 hover:text-white"
                }`}
              >
                {h.label}
              </button>
            ))}
          </motion.div>
        </div>

        {/* 7 — Specification dashboard */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={stage >= 7 ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.9, ease: EASE }}
          className="mt-20 sm:mt-28"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h3 className="font-mono text-[11px] font-normal uppercase tracking-hud text-white">Specification</h3>
            {results.placeholder && <PlaceholderHint>Numbers are placeholders — edit src/data/car.ts</PlaceholderHint>}
          </div>
          <div className="grid grid-cols-2 gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-4">
            {specs.map((s, i) => (
              <div key={s.id} className="group relative bg-black p-5 transition-colors hover:bg-ink-800 sm:p-6">
                <div className="flex items-center justify-between hud">
                  <span>{s.label}</span>
                  <span className="text-white/30">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <div className="mt-4 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold text-white sm:text-4xl">
                    {stage >= 7 ? <Counter value={s.value} decimals={s.decimals ?? 0} duration={1.6} /> : "—"}
                  </span>
                  <span className="font-mono text-xs text-silver-dim">{s.unit}</span>
                </div>
                <div className="mt-5 h-[2px] w-full bg-white/10">
                  <motion.div
                    className="h-full bg-gradient-to-r from-vn to-vn-bright"
                    initial={{ width: 0 }}
                    animate={{ width: stage >= 7 ? `${s.gauge * 100}%` : 0 }}
                    transition={{ duration: 1.4, delay: 0.2 + i * 0.06, ease: EASE }}
                  />
                </div>
                {s.note && <div className="mt-3 text-[11px] text-silver-dim">{s.note}</div>}
              </div>
            ))}
          </div>

          <div className="mt-4 grid gap-4 md:grid-cols-2">
            <BarChart
              title="CFD results · drag coefficient by iteration"
              unit="Cd"
              rows={results.cfd.map((r) => ({ label: r.label, value: r.cd }))}
              max={0.5}
              decimals={3}
              show={stage >= 7}
              lowerIsBetter
            />
            <BarChart
              title="Testing results · 20 m track time"
              unit="s"
              rows={results.testing.map((r) => ({ label: r.label, value: r.time }))}
              max={1.4}
              decimals={3}
              show={stage >= 7}
              lowerIsBetter
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/** Single-series horizontal bar chart; best value highlighted, others recessive. */
function BarChart({
  title,
  unit,
  rows,
  max,
  decimals,
  show,
  lowerIsBetter,
}: {
  title: string;
  unit: string;
  rows: { label: string; value: number }[];
  max: number;
  decimals: number;
  show: boolean;
  lowerIsBetter?: boolean;
}) {
  const best = rows.reduce((b, r) => ((lowerIsBetter ? r.value < b.value : r.value > b.value) ? r : b), rows[0]);
  return (
    <figure className="border border-white/[0.08] bg-ink-900 p-5 sm:p-6">
      <figcaption className="hud">{title}</figcaption>
      <div className="mt-5 space-y-3" aria-hidden>
        {rows.map((r, i) => {
          const isBest = r === best;
          return (
            <div key={r.label} className="group grid grid-cols-[72px_1fr_56px] items-center gap-3" title={`${r.label}: ${r.value.toFixed(decimals)} ${unit}`}>
              <span className="font-mono text-[10px] uppercase tracking-wider text-silver-dim">{r.label}</span>
              <span className="relative h-3 bg-white/[0.04]">
                <motion.span
                  className={`absolute inset-y-0 left-0 rounded-r-[4px] ${isBest ? "bg-vn-bright" : "bg-silver-dim/50 group-hover:bg-silver-dim"}`}
                  initial={{ width: 0 }}
                  animate={{ width: show ? `${(r.value / max) * 100}%` : 0 }}
                  transition={{ duration: 1.1, delay: 0.3 + i * 0.1, ease: EASE }}
                />
              </span>
              <span className={`text-right font-mono text-xs tabular-nums ${isBest ? "text-white" : "text-silver-dim"}`}>
                {r.value.toFixed(decimals)}
              </span>
            </div>
          );
        })}
      </div>
      <table className="sr-only">
        <caption>{title}</caption>
        <thead>
          <tr>
            <th scope="col">Run</th>
            <th scope="col">Value ({unit})</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.label}>
              <td>{r.label}</td>
              <td>{r.value.toFixed(decimals)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}
