"use client";

import { useState } from "react";
import { sponsors, tiers, type Sponsor } from "@/data/sponsors";
import { site } from "@/data/site";
import { asset } from "@/lib/asset";
import { LogoMark } from "../ui/Logo";
import { Magnetic, Reveal, SectionHeader } from "../ui/motion";

export function SponsorsSection() {
  return (
    <section id="sponsors" aria-labelledby="sponsors-title" className="relative overflow-hidden bg-ink-900 py-28 sm:py-36">
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-20" />
      <div className="container-x relative">
        <SectionHeader
          index="11"
          eyebrow="Sponsors"
          title="Powered by partners"
          titleId="sponsors-title"
          lead="Our partners turn an ambitious student project into a real engineering programme — with tools, expertise and belief. In return, we give them a team that represents Vietnam with purpose, and a story worth being part of."
        />

        <div className="mt-16 space-y-12">
          {tiers.map((t) => {
            const list = sponsors.filter((s) => s.tier === t.id);
            if (!list.length) return null;
            const isTitle = t.id === "title";
            return (
              <div key={t.id}>
                <Reveal className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/[0.08] pb-3">
                  <h3 className="font-mono text-[11px] font-normal uppercase tracking-hud text-white">{t.label}</h3>
                  <span className="text-xs text-silver-dim">{t.description}</span>
                </Reveal>
                <ul className={`grid gap-3 ${isTitle ? "grid-cols-1" : "grid-cols-1 xs:grid-cols-2 lg:grid-cols-3"}`}>
                  {list.map((s, i) => (
                    <Reveal as="li" key={s.id} delay={i * 0.06}>
                      <SponsorTile sponsor={s} large={isTitle} />
                    </Reveal>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <Reveal className="relative mt-20 overflow-hidden border border-vn/40 bg-gradient-to-br from-vn/[0.14] via-ink to-ink p-8 sm:p-14">
          <div className="pointer-events-none absolute -right-10 -top-10 w-72 opacity-20">
            <LogoMark className="h-auto w-full" />
          </div>
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_auto] lg:items-end">
            <div>
              <div className="hud text-vn-bright">Partnership opportunities open · Season {site.season}</div>
              <h3 className="mt-4 text-[clamp(1.8rem,4.5vw,3.5rem)] font-bold uppercase leading-[0.95]">Become part of the journey</h3>
              <p className="mt-4 max-w-xl text-silver">
                Brand placement on the car and pit display, content across our channels, and a direct connection to the
                next generation of Vietnamese engineers. Let’s build something together.
              </p>
            </div>
            <Magnetic href="/#contact" className="btn-primary">
              Partner with us <span aria-hidden>→</span>
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function SponsorTile({ sponsor, large }: { sponsor: Sponsor; large: boolean }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <div
      className={`group relative overflow-hidden border border-white/[0.08] bg-ink transition-colors duration-500 hover:border-white/25 focus-within:border-white/25 ${
        large ? "h-56 sm:h-64" : "h-44 sm:h-48"
      }`}
      onMouseLeave={() => setRevealed(false)}
    >
      {/* Logo face */}
      <div
        className={`absolute inset-0 flex items-center justify-center p-8 transition-all duration-500 group-hover:scale-95 group-hover:opacity-0 group-focus-within:opacity-0 ${
          revealed ? "opacity-0" : ""
        }`}
      >
        {sponsor.logo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={asset(sponsor.logo)} alt={`${sponsor.name} logo`} loading="lazy" className="max-h-16 max-w-[70%] object-contain opacity-80" />
        ) : (
          <div className="flex flex-col items-center gap-3 text-center">
            <div className={`flex items-center justify-center border border-dashed border-white/20 ${large ? "h-16 w-56" : "h-12 w-36"}`}>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-silver-dim">Logo</span>
            </div>
            <span className="hud">{sponsor.available ? "Slot available" : sponsor.name}</span>
          </div>
        )}
      </div>

      {/* Detail face (hover / focus / tap) */}
      <div
        className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-br from-ink-700 to-ink p-5 opacity-0 transition-all duration-500 group-hover:opacity-100 group-focus-within:opacity-100 sm:p-6 ${
          revealed ? "opacity-100" : ""
        }`}
      >
        <div>
          <div className="flex items-center justify-between hud">
            <span className="text-vn-bright">{sponsor.contribution}</span>
          </div>
          <div className="mt-2 font-display text-lg font-semibold uppercase text-white">{sponsor.name}</div>
          <p className="mt-2 line-clamp-2 text-sm text-silver">{sponsor.description}</p>
        </div>
        {sponsor.website ? (
          <a href={sponsor.website} target="_blank" rel="noopener noreferrer" className="hud text-white hover:text-vn-bright">
            Visit website ↗
          </a>
        ) : (
          <a href="#contact" className="hud text-white hover:text-vn-bright">
            Claim this slot →
          </a>
        )}
      </div>

      {/* Tap target for touch devices */}
      <button
        type="button"
        className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center text-silver-dim md:hidden"
        aria-label={`${revealed ? "Hide" : "Show"} details for ${sponsor.name}`}
        aria-expanded={revealed}
        onClick={() => setRevealed((r) => !r)}
      >
        {revealed ? "×" : "i"}
      </button>
    </div>
  );
}
