import { site } from "@/data/site";
import { asset } from "@/lib/asset";

/** Small gold marker for content that still needs replacing. */
export function PlaceholderHint({ children = "Replace", className = "" }: { children?: string; className?: string }) {
  if (!site.showPlaceholderHints) return null;
  return <span className={`placeholder-hint ${className}`}>◆ {children}</span>;
}

/**
 * Image with a designed fallback.
 * - With `src`: renders a lazy-loaded image.
 * - Without `src`: renders a technical "slot" that shows the file path the
 *   team should drop a real image into (e.g. /images/team/member-01.jpg).
 */
export function MediaFrame({
  src,
  expected,
  alt,
  className = "",
  ratio = "aspect-[16/9]",
  label,
  priority = false,
  tone = "neutral",
}: {
  src?: string;
  expected: string;
  alt: string;
  className?: string;
  ratio?: string;
  label?: string;
  priority?: boolean;
  tone?: "neutral" | "red" | "gold";
}) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-ink-700 ${ratio} ${className}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset(src)}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
    );
  }

  const glow =
    tone === "red"
      ? "radial-gradient(ellipse at 70% 20%, rgba(218,37,29,0.28), transparent 60%)"
      : tone === "gold"
        ? "radial-gradient(ellipse at 30% 20%, rgba(201,164,76,0.22), transparent 60%)"
        : "radial-gradient(ellipse at 60% 10%, rgba(200,204,212,0.12), transparent 60%)";

  return (
    <div
      role="img"
      aria-label={`${alt} (placeholder image)`}
      className={`relative overflow-hidden border border-white/[0.07] bg-ink-800 ${ratio} ${className}`}
    >
      <div className="grid-bg-fine absolute inset-0 opacity-70" />
      <div className="absolute inset-0" style={{ background: glow }} />
      <svg className="absolute inset-0 h-full w-full opacity-[0.12]" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden>
        <line x1="0" y1="0" x2="100" y2="100" stroke="white" strokeWidth="0.2" vectorEffect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" stroke="white" strokeWidth="0.2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute left-3 top-3 hud">{label ?? "IMG // SLOT"}</div>
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
        <svg viewBox="0 0 24 24" className="h-6 w-6 text-silver-dim" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
          <rect x="3" y="5" width="18" height="14" rx="1" />
          <circle cx="9" cy="10" r="1.6" />
          <path d="M3 17l5-5 4 4 3-3 6 6" />
        </svg>
        {site.showPlaceholderHints && (
          <span className="max-w-full break-all font-mono text-[10px] tracking-wider text-gold/90">{expected}</span>
        )}
      </div>
    </div>
  );
}
