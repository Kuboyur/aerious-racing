"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { vietnamThemes } from "@/data/content";
import { stats, vietnamStatIds } from "@/data/stats";
import { useReducedMotion } from "@/lib/hooks";
import { PlaceholderHint } from "../ui/Media";
import { Counter, EASE, Reveal, SectionHeader, TextReveal } from "../ui/motion";

/** Simplified outline of Việt Nam (projected lon/lat, abstracted). */
const VN_PATH =
  "M33.0 53.2 L45.3 39.9 L63.3 51.4 L75.9 38.8 L87.4 39.5 L99.3 49.6 L109.4 41.7 L126.3 38.1 L138.9 28.0 L147.9 17.9 L156.5 29.1 L172.0 33.4 L197.9 36.6 L196.5 55.7 L209.8 69.4 L221.0 82.0 L245.8 83.8 L235.0 92.8 L218.8 103.6 L200.8 114.4 L191.8 127.0 L175.6 141.4 L164.8 164.8 L159.4 179.2 L173.8 197.2 L188.2 211.6 L193.6 229.6 L211.6 249.4 L233.2 267.4 L251.2 280.7 L260.2 298.0 L272.8 312.4 L278.2 334.0 L287.2 362.8 L290.8 384.4 L296.2 397.0 L287.2 418.6 L287.9 434.8 L278.2 451.0 L258.4 463.6 L238.6 474.4 L215.2 485.2 L199.0 490.6 L193.6 508.6 L184.6 517.6 L170.2 528.4 L150.4 541.0 L128.8 550.7 L129.9 528.4 L132.4 508.6 L137.8 497.8 L127.0 492.4 L117.3 485.9 L120.9 480.9 L137.8 467.2 L152.2 465.4 L166.6 469.0 L177.4 463.6 L186.4 442.0 L199.0 429.4 L215.2 418.6 L227.8 415.0 L224.2 391.6 L229.6 373.6 L224.2 355.6 L227.8 330.4 L222.4 319.6 L231.4 299.8 L215.2 278.2 L197.2 267.4 L191.8 249.4 L173.8 233.2 L159.4 217.0 L139.6 195.4 L121.6 182.8 L96.4 164.8 L103.6 154.0 L121.6 148.6 L134.2 141.4 L114.4 130.6 L92.8 118.0 L71.2 110.8 L60.4 96.4 L53.2 78.4 L42.4 71.2 L33.4 64.0Z";

const CITIES = [
  { id: "hn", name: "HÀ NỘI", x: 166.6, y: 102.5 },
  { id: "dn", name: "ĐÀ NẴNG", x: 251.9, y: 281.8 },
  { id: "hcm", name: "TP. HỒ CHÍ MINH", x: 197.2, y: 471.5 },
];

const ROUTES = [
  { id: "eu", from: "hn", label: "EUROPE", sub: "→ 9,000+ KM", to: { x: 880, y: 70 }, c: { x: 520, y: -20 } },
  { id: "world", from: "dn", label: "WORLD FINALS", sub: "→ THE GOAL", to: { x: 880, y: 250 }, c: { x: 560, y: 150 } },
  { id: "am", from: "hcm", label: "AMERICAS", sub: "→ 13,000+ KM", to: { x: 880, y: 390 }, c: { x: 560, y: 330 } },
  { id: "apac", from: "hcm", label: "ASIA-PACIFIC", sub: "→ REGION", to: { x: 880, y: 530 }, c: { x: 520, y: 590 } },
];

function VietnamMap() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const city = (id: string) => CITIES.find((c) => c.id === id)!;

  return (
    <svg
      ref={ref}
      viewBox="0 0 900 580"
      className="h-auto w-full"
      role="img"
      aria-label="Map of Vietnam with glowing routes connecting Hà Nội, Đà Nẵng and Hồ Chí Minh City to Europe, the Americas, Asia-Pacific and the World Finals"
    >
      <defs>
        <linearGradient id="vn-fill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#da251d" stopOpacity="0.28" />
          <stop offset="1" stopColor="#da251d" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="route" x1="0" x2="1">
          <stop offset="0" stopColor="#ff3b2f" />
          <stop offset="1" stopColor="#c9a44c" />
        </linearGradient>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.8" fill="rgba(255,255,255,0.08)" />
        </pattern>
      </defs>

      <rect width="900" height="580" fill="url(#dots)" />

      {/* Latitude lines */}
      {[100, 200, 300, 400, 500].map((y) => (
        <line key={y} x1="0" x2="900" y1={y} y2={y} stroke="rgba(255,255,255,0.04)" />
      ))}

      <motion.path
        d={VN_PATH}
        fill="url(#vn-fill)"
        stroke="#ff3b2f"
        strokeWidth="1.4"
        strokeLinejoin="round"
        initial={{ pathLength: 0, fillOpacity: 0 }}
        animate={inView ? { pathLength: 1, fillOpacity: 1 } : {}}
        transition={{ pathLength: { duration: 2.2, ease: EASE }, fillOpacity: { delay: 1.4, duration: 1 } }}
        filter="url(#glow)"
      />

      {/* Hoàng Sa & Trường Sa */}
      <g fill="#ff3b2f" opacity="0.7">
        {[
          [388, 265],
          [394, 272],
          [382, 270],
          [460, 500],
          [468, 492],
          [452, 506],
          [470, 508],
        ].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="1.8" />
        ))}
      </g>
      <text x="400" y="258" className="fill-silver-dim" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="2">
        HOÀNG SA
      </text>
      <text x="476" y="490" className="fill-silver-dim" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="2">
        TRƯỜNG SA
      </text>

      {/* Routes */}
      {ROUTES.map((r, i) => {
        const a = city(r.from);
        const d = `M${a.x} ${a.y} Q${r.c.x} ${r.c.y} ${r.to.x} ${r.to.y}`;
        return (
          <g key={r.id}>
            <motion.path
              id={`route-${r.id}`}
              d={d}
              fill="none"
              stroke="url(#route)"
              strokeWidth="1.2"
              strokeDasharray="1 0"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={inView ? { pathLength: 1, opacity: 0.9 } : {}}
              transition={{ delay: 1.6 + i * 0.25, duration: 1.6, ease: EASE }}
            />
            {inView && !reduce && (
              <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 + i * 0.25, duration: 0.6 }}>
                <circle r="3" fill="#fff" filter="url(#glow)">
                  <animateMotion dur={`${3.2 + i * 0.4}s`} repeatCount="indefinite" rotate="auto">
                    <mpath href={`#route-${r.id}`} />
                  </animateMotion>
                </circle>
              </motion.g>
            )}
            <motion.g
              initial={{ opacity: 0, x: -10 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 2.6 + i * 0.25, duration: 0.8 }}
            >
              <circle cx={r.to.x} cy={r.to.y} r="3.5" fill="#c9a44c" />
              <text x={r.to.x - 10} y={r.to.y - 12} textAnchor="end" fill="#fff" fontSize="12" fontFamily="var(--font-mono)" letterSpacing="2.5">
                {r.label}
              </text>
              <text x={r.to.x - 10} y={r.to.y + 18} textAnchor="end" fill="#8a8f99" fontSize="9" fontFamily="var(--font-mono)" letterSpacing="2">
                {r.sub}
              </text>
            </motion.g>
          </g>
        );
      })}

      {/* Cities */}
      {CITIES.map((c, i) => (
        <motion.g
          key={c.id}
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 1.2 + i * 0.2 }}
        >
          <circle cx={c.x} cy={c.y} r="4" fill="#fff" />
          {!reduce && (
            <circle cx={c.x} cy={c.y} r="4" fill="none" stroke="#ff3b2f" strokeWidth="1.5" className="animate-pulse-ring" style={{ transformOrigin: `${c.x}px ${c.y}px`, transformBox: "view-box" }} />
          )}
          <text
            x={c.id === "hn" ? c.x - 12 : c.x + 12}
            y={c.y + 4}
            textAnchor={c.id === "hn" ? "end" : "start"}
            fill="#e9ebef"
            fontSize="10"
            fontFamily="var(--font-mono)"
            letterSpacing="2"
          >
            {c.name}
          </text>
        </motion.g>
      ))}
    </svg>
  );
}

/** Abstract motif inspired by the concentric rings of Đông Sơn bronze drums. */
export function DongSonMotif({ className = "" }: { className?: string }) {
  const rays = Array.from({ length: 14 });
  const birds = Array.from({ length: 18 });
  const ticks = Array.from({ length: 72 });
  return (
    <svg viewBox="-200 -200 400 400" className={className} aria-hidden fill="none" stroke="currentColor">
      <circle r="196" strokeWidth="0.6" />
      <circle r="186" strokeWidth="0.4" />
      {ticks.map((_, i) => (
        <line key={i} x1="0" y1="-186" x2="0" y2="-176" strokeWidth="0.5" transform={`rotate(${i * 5})`} />
      ))}
      <circle r="170" strokeWidth="0.4" />
      {birds.map((_, i) => (
        <path key={i} d="M-10 -150 L0 -142 L14 -154" strokeWidth="0.8" transform={`rotate(${i * 20})`} />
      ))}
      <circle r="130" strokeWidth="0.4" />
      <circle r="120" strokeWidth="0.4" strokeDasharray="1 5" />
      <circle r="100" strokeWidth="0.4" />
      {rays.map((_, i) => (
        <path key={i} d="M0 -58 L6 -12 L0 0 L-6 -12Z" strokeWidth="0.6" transform={`rotate(${(i * 360) / 14})`} />
      ))}
      <circle r="12" strokeWidth="0.6" />
    </svg>
  );
}

export function VietnamSection() {
  const [active, setActive] = useState(vietnamThemes[0].id);

  return (
    <section id="vietnam" aria-labelledby="vietnam-title" className="relative overflow-hidden py-28 sm:py-40">
      <div className="pointer-events-none absolute -right-40 top-20 h-[640px] w-[640px] text-gold opacity-[0.07] sm:-right-20">
        <DongSonMotif className="h-full w-full animate-spin-slow" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_40%,rgba(218,37,29,0.12),transparent_55%)]" />

      <div className="container-x relative">
        <SectionHeader
          index="03"
          eyebrow="Việt Nam · Vietnam"
          title="Built in Vietnam. Driven by possibility."
          titleId="vietnam-title"
          lead="Vietnam is not simply where we are from. It is part of who we are — and part of what we want the world to see: a country of young builders moving fast, with the ambition to compete anywhere."
        />

        <div className="mt-16 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <Reveal className="corner-brackets relative border border-white/[0.07] bg-ink-900/60 p-3 sm:p-6">
            <div className="mb-3 flex items-center justify-between hud">
              <span>Route map // VN ▸ World</span>
              <span className="text-vn-bright">Live</span>
            </div>
            <VietnamMap />
          </Reveal>

          <div>
            <ul className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {vietnamThemes.map((t, i) => {
                const on = active === t.id;
                return (
                  <Reveal as="li" key={t.id} delay={i * 0.06}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(t.id)}
                      onFocus={() => setActive(t.id)}
                      onClick={() => setActive(t.id)}
                      aria-expanded={on}
                      className="group flex w-full items-start gap-5 py-5 text-left"
                    >
                      <span className={`mt-1 font-mono text-[11px] transition-colors ${on ? "text-gold" : "text-silver-dim"}`}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`block font-display text-lg font-semibold uppercase transition-colors sm:text-xl ${
                            on ? "text-white" : "text-silver-dim group-hover:text-silver"
                          }`}
                        >
                          {t.title}
                        </span>
                        <motion.span
                          initial={false}
                          animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                          transition={{ duration: 0.4, ease: EASE }}
                          className="block overflow-hidden"
                        >
                          <span className="block pt-2 text-sm leading-relaxed text-silver">{t.body}</span>
                        </motion.span>
                      </span>
                      <span
                        aria-hidden
                        className={`mt-2 h-px w-6 transition-all duration-500 ${on ? "w-10 bg-vn-bright" : "bg-white/20"}`}
                      />
                    </button>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Statement */}
        <div className="relative mt-28 sm:mt-40">
          <div className="mb-6 flex items-center gap-3 hud">
            <span className="text-gold">★</span> Our promise
          </div>
          <TextReveal
            as="p"
            text="FROM VIETNAM. FOR THE WORLD."
            className="font-display text-[clamp(2.4rem,9vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.03em] text-white"
          />
          <div className="mt-8 h-px w-full bg-gradient-to-r from-vn via-gold/60 to-transparent" />
        </div>

        {/* Counters */}
        <div className="mt-14 grid grid-cols-2 gap-px bg-white/[0.08] lg:grid-cols-5">
          {vietnamStatIds.map((id, i) => {
            const s = stats[id];
            return (
              <Reveal
                key={id}
                delay={i * 0.08}
                className={`bg-ink p-5 sm:p-7 ${i === vietnamStatIds.length - 1 ? "col-span-2 lg:col-span-1" : ""}`}
              >
                <div className="font-display text-3xl font-bold text-white sm:text-5xl">
                  <Counter value={s.value} />
                  <span className="text-vn-bright">{s.suffix}</span>
                </div>
                <div className="mt-3 hud">{s.label}</div>
                {s.placeholder && <PlaceholderHint className="mt-3">Update value</PlaceholderHint>}
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
