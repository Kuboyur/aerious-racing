"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { goals } from "@/data/content";
import { useReducedMotion } from "@/lib/hooks";
import { EASE, SectionHeader } from "../ui/motion";

export function GoalsSection() {
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();

  return (
    <section id="goals" aria-labelledby="goals-title" className="relative overflow-hidden py-28 sm:py-36">
      <div className="container-x relative">
        <SectionHeader index="12" eyebrow="Our goals" title="Where we’re going" titleId="goals-title" />

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
          {/* Targeting interface */}
          <div className="relative mx-auto aspect-square w-full max-w-[520px]" aria-hidden>
            <svg viewBox="-200 -200 400 400" className="h-full w-full">
              <defs>
                <radialGradient id="radar-bg">
                  <stop offset="0" stopColor="rgba(218,37,29,0.14)" />
                  <stop offset="1" stopColor="rgba(218,37,29,0)" />
                </radialGradient>
                <linearGradient id="sweep" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="rgba(255,59,47,0)" />
                  <stop offset="1" stopColor="rgba(255,59,47,0.35)" />
                </linearGradient>
              </defs>
              <circle r="190" fill="url(#radar-bg)" />
              {[190, 145, 100, 55].map((r) => (
                <circle key={r} r={r} fill="none" stroke="rgba(255,255,255,0.1)" />
              ))}
              {Array.from({ length: 36 }).map((_, i) => (
                <line key={i} x1="0" y1="-190" x2="0" y2={i % 3 === 0 ? -178 : -184} stroke="rgba(255,255,255,0.25)" transform={`rotate(${i * 10})`} />
              ))}
              <line x1="-190" x2="190" y1="0" y2="0" stroke="rgba(255,255,255,0.08)" />
              <line y1="-190" y2="190" x1="0" x2="0" stroke="rgba(255,255,255,0.08)" />
              {!reduce && (
                <g style={{ animation: "spin-slow 6s linear infinite", transformOrigin: "0 0" }}>
                  <path d="M0 0 L190 0 A190 190 0 0 0 134 -134 Z" fill="url(#sweep)" />
                  <line x1="0" y1="0" x2="190" y2="0" stroke="#ff3b2f" strokeOpacity="0.6" />
                </g>
              )}
              {goals.map((g, i) => {
                const a = ((g.angle - 90) * Math.PI) / 180;
                const x = Math.cos(a) * g.radius * 190;
                const y = Math.sin(a) * g.radius * 190;
                const on = active === g.number;
                return (
                  <motion.g
                    key={g.number}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
                    style={{ transformOrigin: `${x}px ${y}px`, transformBox: "view-box" }}
                  >
                    <circle cx={x} cy={y} r={on ? 14 : 9} fill="none" stroke={on ? "#ff3b2f" : "rgba(255,255,255,0.4)"} style={{ transition: "all .3s" }} />
                    <circle cx={x} cy={y} r="3.5" fill={on ? "#ff3b2f" : "#fff"} />
                    <text x={x + 16} y={y + 4} fill={on ? "#fff" : "#8a8f99"} fontSize="11" fontFamily="var(--font-mono)" letterSpacing="1.5">
                      {g.number}
                    </text>
                  </motion.g>
                );
              })}
              <circle r="4" fill="#ff3b2f" />
            </svg>
            <div className="absolute left-0 top-0 hud">Target acquisition</div>
            <div className="absolute bottom-0 right-0 text-right hud">
              Lock <span className="text-vn-bright">{active ?? "--"}</span> / 05
            </div>
          </div>

          <ol className="space-y-2">
            {goals.map((g, i) => {
              const on = active === g.number;
              return (
                <motion.li
                  key={g.number}
                  initial={{ opacity: 0, x: 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ delay: i * 0.12, duration: 0.8, ease: EASE }}
                >
                  <div
                    tabIndex={0}
                    onMouseEnter={() => setActive(g.number)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(g.number)}
                    onBlur={() => setActive(null)}
                    className={`group relative flex items-start gap-6 overflow-hidden border p-5 transition-colors duration-300 sm:p-6 ${
                      on ? "border-vn-bright/50 bg-vn/[0.08]" : "border-white/[0.08]"
                    }`}
                  >
                    <span className="font-display text-4xl font-bold leading-none text-outline sm:text-5xl">{g.number}</span>
                    <span>
                      <span className="block font-display text-lg font-semibold uppercase leading-tight text-white sm:text-xl">{g.title}</span>
                      <span className="mt-2 block text-sm text-silver">{g.body}</span>
                    </span>
                    <span className={`absolute bottom-0 left-0 h-px bg-vn-bright transition-all duration-500 ${on ? "w-full" : "w-0"}`} />
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
