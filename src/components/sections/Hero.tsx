"use client";

import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useSectionProgress } from "@/lib/useSectionProgress";
import { useRef, useState } from "react";
import { getIntroDelay } from "@/lib/intro";
import { site } from "@/data/site";
import { useReducedMotion } from "@/lib/hooks";
import { CarSVG } from "../ui/CarSVG";
import { EASE, Magnetic, Ticker } from "../ui/motion";

const STREAKS = [
  { top: "38%", w: "38vw", delay: "0s", dur: "2.4s", op: 0.5 },
  { top: "46%", w: "22vw", delay: "0.9s", dur: "1.9s", op: 0.35 },
  { top: "55%", w: "46vw", delay: "0.4s", dur: "2.8s", op: 0.6 },
  { top: "61%", w: "18vw", delay: "1.6s", dur: "2.1s", op: 0.3 },
  { top: "67%", w: "30vw", delay: "1.1s", dur: "2.6s", op: 0.45 },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const [d] = useState(getIntroDelay); // intro delay offset
  const scrollYProgress = useSectionProgress(ref, "sticky");

  // Scroll-linked transition: hero recedes, mission statement takes over.
  const heroOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.45], [1, 1.08]);
  const titleY = useTransform(scrollYProgress, [0, 0.45], ["0%", "-30%"]);
  const carX = useTransform(scrollYProgress, [0, 0.5], ["0%", "-60%"]);
  const carOpacity = useTransform(scrollYProgress, [0.15, 0.45], [1, 0]);
  const gridScale = useTransform(scrollYProgress, [0, 1], [1, 1.6]);
  const lineScale = useTransform(scrollYProgress, [0.35, 0.95], [0, 1]);

  // Mouse parallax for the car + CAD coordinates readout.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(useTransform(mx, [-1, 1], [-14, 14]), { stiffness: 60, damping: 20 });
  const py = useSpring(useTransform(my, [-1, 1], [-8, 8]), { stiffness: 60, damping: 20 });
  const cadRef = useRef<HTMLSpanElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const nx = (e.clientX / window.innerWidth) * 2 - 1;
    const ny = (e.clientY / window.innerHeight) * 2 - 1;
    mx.set(nx);
    my.set(ny);
    if (cadRef.current) {
      cadRef.current.textContent = `X ${(nx * 105).toFixed(2).padStart(7, " ")}  Y ${(ny * -32.5).toFixed(2).padStart(6, " ")}  Z ${(18.4 + nx * ny * 4).toFixed(2)}`;
    }
  };

  return (
    <section
      id="home"
      ref={ref}
      aria-label="Serious Racing — introduction"
      className={`relative ${reduce ? "" : "h-[220vh]"}`}
      onPointerMove={onMove}
    >
      <div className={`${reduce ? "relative" : "sticky top-0"} h-[100svh] min-h-[620px] overflow-hidden`}>
        {/* Background: grid, vignette, red horizon glow */}
        <motion.div style={{ scale: reduce ? 1 : gridScale }} className="absolute inset-0">
          <div className="absolute -inset-16 grid-bg opacity-60 mask-radial animate-grid-drift" />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_45%_at_50%_72%,rgba(218,37,29,0.22),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-[70%] h-px bg-gradient-to-r from-transparent via-vn-bright/60 to-transparent" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#050506_95%)]" />

        {/* Speed streaks (motion blur) */}
        {!reduce && (
          <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
            {STREAKS.map((s, i) => (
              <span
                key={i}
                className="animate-streak absolute left-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
                style={{ top: s.top, width: s.w, opacity: s.op, animationDelay: s.delay, animationDuration: s.dur }}
              />
            ))}
          </div>
        )}

        <motion.div
          style={reduce ? undefined : { opacity: heroOpacity, scale: heroScale }}
          className="relative flex h-full flex-col"
        >
          {/* Title block */}
          <motion.div
            style={reduce ? undefined : { y: titleY }}
            className="container-x relative z-10 flex flex-1 flex-col justify-center pt-24 sm:pt-28 lg:justify-start lg:pt-[18vh]"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: d, duration: 0.8 }}
              className="mb-5 flex flex-wrap items-center gap-3 hud"
            >
              <span className="flex items-center gap-2 text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-vn-bright shadow-[0_0_10px_#ff3b2f]" /> {site.competition}
              </span>
              <span className="hidden h-px w-8 bg-white/25 sm:block" />
              <span>Season {site.season}</span>
            </motion.div>

            <h1 className="sr-only">
              {site.nameUpper} — {site.tagline}
            </h1>
            <div aria-hidden className="font-display font-bold uppercase leading-[0.86] tracking-[-0.03em]">
              {["SERIOUS", "RACING"].map((word, wi) => (
                <div key={word} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "105%" }}
                    animate={{ y: "0%" }}
                    transition={{ delay: d + 0.05 + wi * 0.12, duration: 1.1, ease: EASE }}
                    className={`text-[clamp(3.1rem,13vw,11.5rem)] ${wi === 0 ? "text-metal" : "text-white"}`}
                  >
                    {word}
                    {wi === 1 && <span className="text-vn-bright">.</span>}
                  </motion.div>
                </div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: d + 0.5, duration: 0.9, ease: EASE }}
              className="mt-6 flex max-w-3xl flex-col gap-3 sm:mt-8"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-white sm:text-xs">{site.tagline}</p>
              <p className="text-base text-silver sm:text-lg">{site.supporting}</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: d + 0.65, duration: 0.9, ease: EASE }}
              className="relative z-20 mt-8 flex flex-wrap gap-3 sm:gap-4"
            >
              <Magnetic href="/#journey" className="btn-primary">
                Explore our journey <span aria-hidden>→</span>
              </Magnetic>
              <Magnetic href="/#team" className="btn-ghost">
                Meet the team
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* Car + telemetry overlays */}
          <motion.div
            style={reduce ? undefined : { x: carX, opacity: carOpacity }}
            className="pointer-events-none relative z-0 mx-auto -mt-2 w-[min(760px,100%)] px-4 pb-20 sm:pb-16 lg:absolute lg:bottom-[4vh] lg:right-[3vw] lg:mt-0 lg:w-[min(900px,58vw)] lg:px-0 lg:pb-0"
          >
            <motion.div
              initial={{ opacity: 0, x: 140, filter: "blur(18px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{ delay: d + 0.2, duration: 1.4, ease: EASE }}
            >
              <motion.div style={reduce ? undefined : { x: px, y: py }} className="relative">
                <CarSVG spin={!reduce} className="h-auto w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.8)]" />
                <Telemetry cadRef={cadRef} reduce={reduce} delay={d + 0.9} />
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Scroll indicator */}
          <motion.a
            href="#story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: d + 1.1 }}
            className="absolute bottom-6 left-1/2 z-20 hidden -translate-x-1/2 flex-col items-center gap-2 sm:flex lg:left-10 lg:translate-x-0"
            aria-label="Scroll to our story"
          >
            <span className="relative h-10 w-6 rounded-full border border-white/30">
              <span className="animate-scroll-dot absolute left-1/2 top-1.5 h-1.5 w-1 -translate-x-1/2 rounded-full bg-white" />
            </span>
            <span className="hud">Scroll</span>
          </motion.a>

          {/* Corner HUD */}
          <div aria-hidden className="pointer-events-none absolute right-4 top-28 hidden text-right hud sm:right-6 md:block lg:right-10 lg:top-[18vh]">
            <div className="text-white">21.0285° N · 105.8542° E</div>
            <div>Hà Nội · Việt Nam</div>
          </div>
        </motion.div>

        {/* Mission statement that the hero transforms into */}
        {!reduce && <HeroMission progress={scrollYProgress} lineScale={lineScale} />}
      </div>
      {reduce && <StaticMission />}
    </section>
  );
}

function Telemetry({
  cadRef,
  reduce,
  delay,
}: {
  cadRef: React.RefObject<HTMLSpanElement | null>;
  reduce: boolean;
  delay: number;
}) {
  const item = "absolute hidden sm:block";
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay, duration: 1 }}
      className="absolute inset-0 font-mono text-[9px] uppercase tracking-[0.16em] text-silver-dim lg:text-[10px]"
    >
      {/* Speed */}
      <div className={`${item} left-[2%] top-[18%]`}>
        <Callout label="Speed" unit="km/h" dir="right">
          <Ticker base={76.4} spread={2.2} />
        </Callout>
      </div>
      {/* Downforce */}
      <div className={`${item} left-[40%] top-[4%]`}>
        <Callout label="Downforce" unit="N" dir="down">
          <Ticker base={0.18} spread={0.02} decimals={3} />
        </Callout>
      </div>
      {/* Drag */}
      <div className={`${item} right-[4%] top-[2%]`}>
        <Callout label="Drag · Cd" unit="" dir="down">
          <Ticker base={0.312} spread={0.006} decimals={3} interval={260} />
        </Callout>
      </div>
      {/* CAD coords */}
      <div className={`${item} -bottom-[4%] left-[8%]`}>
        <span className="text-silver-dim">CAD </span>
        <span ref={cadRef} className="whitespace-pre text-white">
          X   0.00  Y   0.00  Z 18.40
        </span>
      </div>
      <div className={`${item} -bottom-[6%] right-[2%] text-right`}>
        <div className="text-vn-bright">VIETNAM</div>
        <div>F1 IN SCHOOLS</div>
        <div className="text-white">
          AERO // {reduce ? "READY" : <span className="animate-blink">ACTIVE</span>}
        </div>
      </div>
      {/* Airflow lines over the body */}
      {!reduce && (
        <svg viewBox="0 0 1000 380" className="absolute inset-0 h-full w-full" fill="none">
          {[150, 172, 196].map((y, i) => (
            <path
              key={y}
              d={`M-40 ${y + 60} C200 ${y + 40} 420 ${y - 10} 640 ${y - 24} S 960 ${y - 40} 1060 ${y - 30}`}
              stroke="url(#flow)"
              strokeWidth="1"
              strokeDasharray="6 18"
              opacity={0.55 - i * 0.12}
            >
              <animate attributeName="stroke-dashoffset" from="0" to="-240" dur={`${2.2 + i * 0.5}s`} repeatCount="indefinite" />
            </path>
          ))}
          <defs>
            <linearGradient id="flow" x1="0" x2="1">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset="0.5" stopColor="#ff3b2f" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
        </svg>
      )}
    </motion.div>
  );
}

function Callout({
  label,
  unit,
  children,
  dir,
}: {
  label: string;
  unit: string;
  children: React.ReactNode;
  dir: "right" | "down";
}) {
  return (
    <div className="flex items-start gap-2">
      <div className="border-l border-vn-bright/70 pl-2">
        <div>{label}</div>
        <div className="text-[13px] text-white lg:text-sm">
          {children} <span className="text-[9px] text-silver-dim">{unit}</span>
        </div>
      </div>
      {dir === "down" ? (
        <span className="mt-6 block h-10 w-px bg-gradient-to-b from-white/40 to-transparent" />
      ) : (
        <span className="mt-3 block h-px w-10 bg-gradient-to-r from-white/40 to-transparent" />
      )}
    </div>
  );
}

const MISSION_WORDS = "We race for more than the finish line.".split(" ");

function HeroMission({ progress, lineScale }: { progress: MotionValue<number>; lineScale: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.32, 0.5], [0, 1]);
  return (
    <motion.div
      style={{ opacity }}
      className="pointer-events-none absolute inset-0 z-10 flex items-center"
      aria-hidden
    >
      <div className="container-x">
        <div className="mb-8 flex items-center gap-4 hud">
          <span className="text-vn-bright">00</span>
          <motion.span style={{ scaleX: lineScale }} className="block h-px w-40 origin-left bg-vn-bright" />
          <span>Mission brief</span>
        </div>
        <p className="max-w-6xl font-display text-[clamp(2.2rem,7.5vw,7rem)] font-bold uppercase leading-[0.95] tracking-[-0.02em]">
          {MISSION_WORDS.map((w, i) => (
            <Word key={i} word={w} i={i} progress={progress} highlight={w === "more"} />
          ))}
        </p>
      </div>
    </motion.div>
  );
}

function Word({ word, i, progress, highlight }: { word: string; i: number; progress: MotionValue<number>; highlight: boolean }) {
  const start = 0.4 + i * 0.05;
  const o = useTransform(progress, [start, start + 0.08], [0.12, 1]);
  const y = useTransform(progress, [start, start + 0.08], [20, 0]);
  return (
    <motion.span style={{ opacity: o, y }} className={`mr-[0.25em] inline-block ${highlight ? "text-vn-bright" : "text-white"}`}>
      {word}
    </motion.span>
  );
}

function StaticMission() {
  return (
    <div className="container-x py-24">
      <p className="max-w-6xl font-display text-[clamp(2rem,6vw,5.5rem)] font-bold uppercase leading-[0.95] text-white">
        We race for <span className="text-vn-bright">more</span> than the finish line.
      </p>
    </div>
  );
}
