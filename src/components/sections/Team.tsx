"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { departments, team, type Department, type TeamMember } from "@/data/team";
import { site } from "@/data/site";
import { MediaFrame, PlaceholderHint } from "../ui/Media";
import { EASE, Reveal, SectionHeader } from "../ui/motion";
import { Panel } from "../ui/Panel";

export function TeamSection() {
  const [dept, setDept] = useState<Department | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const member = team.find((m) => m.id === openId) ?? null;

  return (
    <section id="team" aria-labelledby="team-title" className="relative overflow-hidden bg-ink-900 py-28 sm:py-36">
      <div className="container-x relative">
        <SectionHeader
          index="07"
          eyebrow="The team"
          title="The people behind the machine"
          titleId="team-title"
          lead="A professional structure, run by students. Every role connects to the car, the brand and the community — select a department to see who drives it."
        />

        {/* Department map */}
        <Reveal className="mt-14">
          <div role="group" aria-label="Filter by department" className="flex flex-wrap gap-2">
            <DeptChip label="All" count={team.length} active={dept === null} onClick={() => setDept(null)} />
            {departments.map((d) => (
              <DeptChip
                key={d.id}
                label={d.label}
                count={team.filter((m) => m.department === d.id).length}
                active={dept === d.id}
                onClick={() => setDept(dept === d.id ? null : d.id)}
              />
            ))}
          </div>
          <p className="mt-4 min-h-[1.5em] text-sm text-silver-dim" aria-live="polite">
            {dept ? departments.find((d) => d.id === dept)?.description : "Leadership · Engineering · Enterprise · Media"}
          </p>
        </Reveal>

        <ul className="mt-10 grid grid-cols-1 gap-4 xs:grid-cols-2 lg:grid-cols-4">
          {team.map((m, i) => {
            const dim = dept !== null && m.department !== dept;
            return (
              <Reveal as="li" key={m.id} delay={(i % 4) * 0.08}>
                <motion.button
                  type="button"
                  onClick={() => setOpenId(m.id)}
                  aria-haspopup="dialog"
                  animate={{ opacity: dim ? 0.28 : 1, scale: dim ? 0.98 : 1 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="group relative block w-full overflow-hidden border border-white/[0.08] bg-ink-800 text-left transition-colors hover:border-white/25"
                >
                  <div className="relative overflow-hidden">
                    <div className="transition-transform duration-700 group-hover:scale-[1.04]">
                      {m.photo ? (
                        <MediaFrame src={m.photo} expected={m.expectedPhoto} alt={`Portrait of ${m.name}`} ratio="aspect-[4/5]" />
                      ) : (
                        <PortraitPlaceholder member={m} />
                      )}
                    </div>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-800 via-transparent to-transparent" />
                    <span className="absolute left-4 top-4 font-mono text-[11px] text-white/70">{m.number}</span>
                    <span className="absolute right-4 top-4 chip !border-white/15 !bg-black/40 !py-1 backdrop-blur">
                      {departments.find((d) => d.id === m.department)?.label}
                    </span>
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-px -translate-y-full bg-vn-bright shadow-[0_0_14px_#ff3b2f] transition-transform duration-[900ms] group-hover:translate-y-[520px]" />
                  </div>
                  <div className="relative p-5">
                    <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-vn-bright">{m.role}</div>
                    <div className="mt-2 font-display text-lg font-semibold uppercase text-white">{m.name}</div>
                    <p className="mt-2 line-clamp-2 text-sm text-silver">{m.bio}</p>
                    <div className="mt-4 flex items-center justify-between hud">
                      <span>View profile</span>
                      <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </motion.button>
              </Reveal>
            );
          })}
        </ul>

        {site.showPlaceholderHints && (
          <p className="mt-6 flex flex-wrap items-center gap-3 text-xs text-silver-dim">
            <PlaceholderHint>Team</PlaceholderHint>
            Add names, bios and photos in <code className="font-mono text-silver">src/data/team.ts</code> and{" "}
            <code className="font-mono text-silver">public/images/team/</code>.
          </p>
        )}
      </div>

      <Panel open={!!member} onClose={() => setOpenId(null)} label={member ? `${member.name} — ${member.role}` : "Profile"}>
        {member && <Profile member={member} />}
      </Panel>
    </section>
  );
}

function DeptChip({
  label,
  count,
  active,
  onClick,
}: {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`chip min-h-[44px] !px-4 transition-colors ${active ? "border-vn-bright bg-vn/15 text-white" : "hover:border-white/30 hover:text-white"}`}
    >
      {label}
      <span className="text-silver-dim">{String(count).padStart(2, "0")}</span>
    </button>
  );
}

function PortraitPlaceholder({ member }: { member: TeamMember }) {
  return (
    <div className="relative">
      <MediaFrame expected={member.expectedPhoto} alt={`Portrait of ${member.name}`} ratio="aspect-[4/5]" label="PORTRAIT" tone="red" />
      <svg viewBox="0 0 100 125" className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%] w-full text-white/[0.07]" aria-hidden>
        <circle cx="50" cy="48" r="18" fill="currentColor" />
        <path d="M14 125 C14 92 30 76 50 76 C70 76 86 92 86 125Z" fill="currentColor" />
      </svg>
    </div>
  );
}

function Profile({ member }: { member: TeamMember }) {
  return (
    <div>
      <div className="relative">
        {member.photo ? (
          <MediaFrame src={member.photo} expected={member.expectedPhoto} alt={`Portrait of ${member.name}`} ratio="aspect-[16/10]" />
        ) : (
          <MediaFrame expected={member.expectedPhoto} alt={`Portrait of ${member.name}`} ratio="aspect-[16/10]" label="PORTRAIT" tone="red" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/20 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 sm:p-8">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-vn-bright">
            {member.number} · {member.role}
          </div>
          <h3 className="mt-2 text-3xl font-bold uppercase sm:text-4xl">{member.name}</h3>
        </div>
      </div>
      <div className="space-y-8 p-6 sm:p-8">
        <blockquote className="border-l-2 border-vn pl-5 font-display text-lg leading-snug text-white">“{member.quote}”</blockquote>
        <p className="text-silver">{member.bio}</p>
        <div>
          <h4 className="hud !text-silver-dim">Responsibilities</h4>
          <ul className="mt-3 space-y-2">
            {member.responsibilities.map((r) => (
              <li key={r} className="flex items-start gap-3 text-sm text-silver-light">
                <span className="mt-2 h-1 w-3 shrink-0 bg-vn-bright" aria-hidden /> {r}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="hud !text-silver-dim">Skills</h4>
          <ul className="mt-3 flex flex-wrap gap-2">
            {member.skills.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </div>
        <div className="border-t border-white/10 pt-6">
          <h4 className="hud !text-silver-dim">Contribution to Serious Racing</h4>
          <p className="mt-3 text-sm leading-relaxed text-silver">{member.contribution}</p>
        </div>
        {member.placeholder && <PlaceholderHint>Profile placeholder — edit src/data/team.ts</PlaceholderHint>}
      </div>
    </div>
  );
}
