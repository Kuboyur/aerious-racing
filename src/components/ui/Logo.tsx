import { useId } from "react";

/**
 * Serious Racing mark: three swept, split blades — speed and airflow.
 * Pure SVG, scales cleanly from favicon to billboard.
 */
export function LogoMark({ className = "", title }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 560 380"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={`m-${id}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#5a0906" />
          <stop offset="0.42" stopColor="#da251d" />
          <stop offset="0.78" stopColor="#ff8a7f" />
          <stop offset="1" stopColor="#ffffff" />
        </linearGradient>
      </defs>
      <g fill={`url(#m-${id})`}>
        <path d="M5 375 C150 280 290 190 382 72 C352 138 322 168 326 196 C250 252 122 322 5 375Z" />
        <path d="M356 168 C428 124 500 60 540 8 C522 60 500 88 502 104 C462 128 404 152 356 168Z" />
        <path d="M92 360 C200 302 322 252 414 216 C382 240 346 262 352 287 C262 316 172 342 92 360Z" />
        <path d="M388 264 C452 236 512 210 556 186 C532 210 516 224 520 240 C470 256 422 264 388 264Z" />
        <path d="M278 344 C352 330 442 310 522 290 C492 302 462 314 460 331 C402 341 332 347 278 344Z" />
      </g>
    </svg>
  );
}

export function Logo({ compact = false, className = "" }: { compact?: boolean; className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className={compact ? "h-6 w-9" : "h-8 w-12"} />
      <span className="flex flex-col font-display font-bold uppercase leading-[0.9] text-white">
        <span className={compact ? "text-[13px] tracking-[0.16em]" : "text-[15px] tracking-[0.16em]"}>Serious</span>
        <span
          className={`${compact ? "text-[8.5px]" : "text-[10px]"} font-mono font-medium tracking-[0.62em] text-silver-dim`}
        >
          Racing
        </span>
      </span>
    </span>
  );
}
