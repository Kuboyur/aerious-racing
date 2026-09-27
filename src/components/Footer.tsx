import Link from "next/link";
import { footerLinks, site } from "@/data/site";
import { LogoMark } from "./ui/Logo";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-ink">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-vn to-transparent opacity-60" />
      <div className="container-x relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-4">
              <LogoMark className="h-12 w-[4.5rem]" />
              <div className="font-display text-2xl font-bold uppercase leading-none tracking-[0.08em] text-white sm:text-3xl">
                {site.nameUpper}
              </div>
            </div>
            <p className="mt-6 max-w-sm font-mono text-[11px] uppercase leading-relaxed tracking-[0.22em] text-silver-dim">
              {site.tagline}
            </p>
            <p className="mt-6 text-sm text-silver-dim">
              {site.competition} · {site.country} 🇻🇳
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="eyebrow mb-5 font-mono !text-[11px] !font-normal !tracking-hud !text-silver-dim">Explore</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {footerLinks.map((l) => (
                <li key={l.id}>
                  <Link href={l.href} className="text-sm text-silver transition-colors hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="eyebrow mb-5 font-mono !text-[11px] !font-normal !tracking-hud !text-silver-dim">Follow</h2>
            <ul className="space-y-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border-b border-white/[0.06] pb-3 text-sm text-silver transition-colors hover:text-white"
                  >
                    {s.label}
                    <span aria-hidden className="text-silver-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-vn-bright">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.08] pt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-silver-dim sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {site.name}</span>
          <span>{site.motto}</span>
        </div>
      </div>
      <div
        aria-hidden
        className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[18vw] font-bold uppercase leading-[0.75] text-outline opacity-40"
      >
        Serious
      </div>
    </footer>
  );
}
