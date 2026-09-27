"use client";

import { AnimatePresence, motion, useMotionValue, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { timeline, type TimelineStage } from "@/data/timeline";
import { useIsDesktop, useReducedMotion } from "@/lib/hooks";
import { useSectionProgress } from "@/lib/useSectionProgress";
import { MediaFrame, PlaceholderHint } from "../ui/Media";
import { EASE, Reveal, SectionHeader } from "../ui/motion";
import { Panel } from "../ui/Panel";

const STATUS: Record<TimelineStage["status"], { label: string; cls: string }> = {
  complete: { label: "Complete", cls: "text-emerald-400 border-emerald-400/30" },
  active: { label: "In progress", cls: "text-vn-bright border-vn-bright/40" },
  upcoming: { label: "Upcoming", cls: "text-silver-dim border-white/15" },
};

const INTRO =
  "We started with an idea. Then we turned it into a design. The design became a prototype. The prototype became a machine.";

export function JourneyTimeline() {
  const isDesktop = useIsDesktop();
  const reduce = useReducedMotion();
  const [openId, setOpenId] = useState<string | null>(null);
  const open = timeline.find((t) => t.id === openId) ?? null;

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative bg-ink-900">
      {isDesktop && !reduce ? <HorizontalRail onOpen={setOpenId} /> : <VerticalList />}

      <Panel open={!!open} onClose={() => setOpenId(null)} label={open ? `${open.number} ${open.title}` : "Stage"} wide>
        {open && <StageDetail stage={open} />}
      </Panel>
    </section>
  );
}

function Header({ compact = false }: { compact?: boolean }) {
  const lead = (
    <>
      {INTRO}{" "}
      <span className="text-white">
        Now we’re asking a bigger question: what can a team of students build when engineering becomes more than a
        classroom exercise?
      </span>
    </>
  );
  if (compact) {
    return (
      <div>
        <SectionHeader index="04" eyebrow="Our journey" title="From idea to machine" titleId="journey-title" />
        <p className="mt-5 hidden max-w-2xl text-sm leading-relaxed text-silver [@media(min-height:860px)]:block">{lead}</p>
      </div>
    );
  }
  return <SectionHeader index="04" eyebrow="Our journey" title="From idea to machine" titleId="journey-title" lead={lead} />;
}

/* ───────── Desktop: pinned horizontal scroll ───────── */

function HorizontalRail({ onOpen }: { onOpen: (id: string) => void }) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [dist, setDist] = useState(0);
  const distMV = useMotionValue(0);
  const p = useSectionProgress(sectionRef, "sticky");
  const x = useTransform(() => -p.get() * distMV.get());
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const d = Math.max(0, track.scrollWidth - window.innerWidth);
      setDist(d);
      distMV.set(d);
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [distMV]);

  useEffect(() => p.on("change", (v) => setCurrent(Math.min(timeline.length - 1, Math.round(v * (timeline.length - 1))))), [p]);

  // Keyboard users: when a card gets focus, scroll the page so it is in view.
  const focusCard = (i: number) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    viewportRef.current?.scrollTo({ left: 0 });
    if (!section || !track || !dist) return;
    const card = track.children[i] as HTMLElement;
    const target = Math.min(1, Math.max(0, (card.offsetLeft - 80) / dist));
    const top = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + target * dist, behavior: "smooth" });
  };

  return (
    <div ref={sectionRef} style={{ height: `calc(100vh + ${dist}px)` }} className="relative">
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-30 mask-radial" />
        <div className="container-x relative mb-10 flex items-end justify-between gap-10">
          <Header compact />
          <div className="hidden shrink-0 pb-2 text-right hud xl:block">
            <div className="text-white">
              Stage <span className="tabular-nums">{String(current + 1).padStart(2, "0")}</span> / {timeline.length}
            </div>
            <div>{timeline[current].title}</div>
          </div>
        </div>

        <div ref={viewportRef} className="relative overflow-hidden">
          {/* Rail line */}
          <div className="pointer-events-none absolute left-0 right-0 top-[14px] h-px bg-white/10" />
          <motion.div
            className="pointer-events-none absolute left-0 top-[14px] h-px w-full origin-left bg-gradient-to-r from-vn-deep via-vn-bright to-gold"
            style={{ scaleX: p }}
          />
          <motion.ol ref={trackRef} style={{ x }} className="relative flex w-max gap-5 pl-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))] pr-[10vw]">
            {timeline.map((t, i) => (
              <li key={t.id} className="w-[min(380px,30vw)] shrink-0 pt-0">
                <div className="mb-6 flex items-center gap-3">
                  <span
                    className={`relative z-10 block h-[9px] w-[9px] rotate-45 border ${
                      t.status === "upcoming" ? "border-white/30 bg-ink" : "border-vn-bright bg-vn-bright shadow-[0_0_12px_#ff3b2f]"
                    }`}
                    style={{ marginTop: "10px" }}
                  />
                  <span className="mt-[10px] hud">{t.period}</span>
                </div>
                <StageCard stage={t} onOpen={() => onOpen(t.id)} onFocus={() => focusCard(i)} />
              </li>
            ))}
          </motion.ol>
        </div>

        <div className="container-x relative mt-8 flex items-center gap-4 hud">
          <span>Scroll</span>
          <span className="h-px w-16 bg-white/20" />
          <span>Select a stage to expand</span>
        </div>
      </div>
    </div>
  );
}

function StageCard({ stage, onOpen, onFocus }: { stage: TimelineStage; onOpen: () => void; onFocus?: () => void }) {
  const st = STATUS[stage.status];
  return (
    <button
      type="button"
      onClick={onOpen}
      onFocus={onFocus}
      aria-haspopup="dialog"
      className="group relative flex h-[min(52vh,440px)] w-full flex-col overflow-hidden border border-white/[0.08] bg-ink-800/70 p-7 text-left transition-colors duration-500 hover:border-white/25"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute -right-4 -top-10 font-display text-[10rem] font-bold leading-none text-outline opacity-60 transition-transform duration-700 group-hover:-translate-x-3"
      >
        {stage.number}
      </span>
      <span className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_0%,rgba(218,37,29,0.18),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
      <span className={`chip relative self-start ${st.cls}`}>{st.label}</span>
      <span className="relative mt-auto font-mono text-[11px] text-vn-bright">{stage.number}</span>
      <span className="relative mt-2 font-display text-3xl font-bold uppercase leading-none text-white">{stage.title}</span>
      <span className="relative mt-4 text-sm leading-relaxed text-silver">{stage.summary}</span>
      <span className="relative mt-6 block h-[3px] w-full bg-white/10">
        <span className="block h-full bg-vn-bright" style={{ width: `${stage.progress}%` }} />
      </span>
      <span className="relative mt-4 flex items-center justify-between hud">
        <span>{stage.progress}%</span>
        <span className="flex items-center gap-2 text-white transition-transform group-hover:translate-x-1">
          Expand <span aria-hidden>+</span>
        </span>
      </span>
    </button>
  );
}

/* ───────── Mobile / reduced motion: vertical accordion ───────── */

function VerticalList() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div className="container-x py-28">
      <Header />
      <ol className="relative mt-14 border-l border-white/10 pl-6 sm:pl-10">
        {timeline.map((t, i) => {
          const isOpen = open === t.id;
          const st = STATUS[t.status];
          return (
            <Reveal as="li" key={t.id} delay={Math.min(i, 3) * 0.05} className="relative pb-4">
              <span
                aria-hidden
                className={`absolute -left-[29px] top-6 h-[9px] w-[9px] rotate-45 border sm:-left-[45px] ${
                  t.status === "upcoming" ? "border-white/30 bg-ink" : "border-vn-bright bg-vn-bright shadow-[0_0_10px_#ff3b2f]"
                }`}
              />
              <button
                type="button"
                onClick={() => setOpen(isOpen ? null : t.id)}
                aria-expanded={isOpen}
                aria-controls={`stage-${t.id}`}
                className="w-full border border-white/[0.08] bg-ink-800/60 p-5 text-left transition-colors hover:border-white/20"
              >
                <span className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[11px] text-vn-bright">{t.number}</span>
                  <span className={`chip !py-1 ${st.cls}`}>{st.label}</span>
                </span>
                <span className="mt-3 flex items-center justify-between gap-4">
                  <span className="font-display text-2xl font-bold uppercase leading-none text-white">{t.title}</span>
                  <span aria-hidden className={`text-xl text-silver transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}>
                    +
                  </span>
                </span>
                <span className="mt-3 block text-sm text-silver">{t.summary}</span>
                <span className="mt-4 block h-[3px] w-full bg-white/10">
                  <span className="block h-full bg-vn-bright" style={{ width: `${t.progress}%` }} />
                </span>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`stage-${t.id}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.45, ease: EASE }}
                    className="overflow-hidden border-x border-b border-white/[0.08] bg-ink-900"
                  >
                    <div className="p-5">
                      <StageBody stage={t} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Reveal>
          );
        })}
      </ol>
    </div>
  );
}

function StageBody({ stage }: { stage: TimelineStage }) {
  return (
    <div className="space-y-6">
      <p className="leading-relaxed text-silver">{stage.detail}</p>
      <div>
        <div className="mb-3 hud">Milestones</div>
        <ul className="space-y-2">
          {stage.milestones.map((m, i) => {
            const done = stage.progress >= ((i + 1) / stage.milestones.length) * 100 - 1;
            return (
              <li key={m} className="flex items-center gap-3 text-sm text-silver-light">
                <span
                  aria-hidden
                  className={`flex h-4 w-4 items-center justify-center border text-[10px] ${done ? "border-vn-bright text-vn-bright" : "border-white/25 text-transparent"}`}
                >
                  ✓
                </span>
                {m}
                <span className="sr-only">{done ? "(done)" : "(to do)"}</span>
              </li>
            );
          })}
        </ul>
      </div>
      {stage.media?.map((m) => <MediaFrame key={m.expected} src={m.src} expected={m.expected} alt={m.alt} />)}
      {stage.video && (
        <div className="relative aspect-video w-full">
          <iframe
            src={stage.video}
            title={`${stage.title} video`}
            loading="lazy"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      )}
      {stage.period.includes("TBC") && <PlaceholderHint>Add dates & media in src/data/timeline.ts</PlaceholderHint>}
    </div>
  );
}

function StageDetail({ stage }: { stage: TimelineStage }) {
  const st = STATUS[stage.status];
  return (
    <div className="p-6 pt-20 sm:p-10 sm:pt-20">
      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] text-vn-bright">STAGE {stage.number}</span>
        <span className={`chip !py-1 ${st.cls}`}>{st.label}</span>
      </div>
      <h3 className="mt-4 text-4xl font-bold uppercase sm:text-5xl">{stage.title}</h3>
      <p className="mt-2 hud">{stage.period}</p>
      <div className="mt-6 flex items-center gap-4">
        <div className="h-[3px] flex-1 bg-white/10">
          <motion.div
            className="h-full bg-vn-bright"
            initial={{ width: 0 }}
            animate={{ width: `${stage.progress}%` }}
            transition={{ duration: 1, delay: 0.3, ease: EASE }}
          />
        </div>
        <span className="font-mono text-sm tabular-nums text-white">{stage.progress}%</span>
      </div>
      <p className="mt-8 text-lg text-white">{stage.summary}</p>
      <div className="mt-6">
        <StageBody stage={stage} />
      </div>
    </div>
  );
}
