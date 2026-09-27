"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useReducedMotion } from "@/lib/hooks";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Fade + rise when scrolled into view (once). */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  as = "div",
  ...rest
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section" | "header";
} & Omit<HTMLMotionProps<"div">, "children">) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  );
}

/** Word-by-word masked reveal for headlines. Screen readers get the plain text. */
export function TextReveal({
  text,
  className = "",
  delay = 0,
  as = "h2",
  stagger = 0.06,
  immediate = false,
  id,
}: {
  id?: string;
  text: string;
  className?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  stagger?: number;
  immediate?: boolean;
}) {
  const Tag = as;
  const words = text.split(" ");
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const show = immediate || inView;
  return (
    <Tag ref={ref as never} id={id} className={className} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom -mb-[0.12em]">
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: "110%" }}
            animate={show ? { y: "0%" } : { y: "110%" }}
            transition={{ duration: 0.9, delay: delay + i * stagger, ease: EASE }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/** Number that counts up when it enters the viewport. */
export function Counter({
  value,
  decimals = 0,
  duration = 2,
  className = "",
}: {
  value: number;
  decimals?: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();
  const format = (n: number) =>
    n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

  useEffect(() => {
    const el = ref.current;
    if (!el || !inView) return;
    if (reduce) {
      el.textContent = format(value);
      return;
    }
    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => {
        el.textContent = format(v);
      },
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, reduce]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {format(value)}
    </span>
  );
}

/** Button/link that is gently pulled towards the cursor (desktop only). */
export function Magnetic({
  children,
  href,
  onClick,
  className = "",
  strength = 0.35,
  ariaLabel,
  type,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
  ariaLabel?: string;
  type?: "button" | "submit";
}) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });
  const reduce = useReducedMotion();

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const inner = (
    <>
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      <span className="relative flex items-center gap-3">{children}</span>
    </>
  );

  return (
    <motion.span style={{ x: sx, y: sy }} className="inline-flex" onPointerMove={onMove} onPointerLeave={reset}>
      {href ? (
        <Link href={href} className={`group ${className}`} aria-label={ariaLabel} data-cursor="hover">
          {inner}
        </Link>
      ) : (
        <button type={type ?? "button"} onClick={onClick} className={`group ${className}`} aria-label={ariaLabel} data-cursor="hover">
          {inner}
        </button>
      )}
    </motion.span>
  );
}

/** Standard section header: HUD index, eyebrow, title, lead. */
export function SectionHeader({
  index,
  eyebrow,
  title,
  lead,
  align = "left",
  className = "",
  titleId,
}: {
  titleId?: string;
  index: string;
  eyebrow: string;
  title: string;
  lead?: ReactNode;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <header className={`${center ? "mx-auto text-center" : ""} max-w-4xl ${className}`}>
      <Reveal className={`mb-6 flex items-center gap-4 ${center ? "justify-center" : ""}`}>
        <span className="font-mono text-[11px] tracking-[0.2em] text-vn-bright">{index}</span>
        <span className="h-px w-10 bg-white/25" />
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <TextReveal
        text={title}
        id={titleId}
        as="h2"
        className="text-balance text-[clamp(2rem,6vw,4.75rem)] font-bold uppercase leading-[0.95]"
      />
      {lead && (
        <Reveal delay={0.2} className={`mt-6 max-w-2xl text-base leading-relaxed text-silver sm:text-lg ${center ? "mx-auto" : ""}`}>
          {lead}
        </Reveal>
      )}
    </header>
  );
}

/** Ticking telemetry value (random walk within range). */
export function Ticker({
  base,
  spread,
  decimals = 1,
  interval = 180,
}: {
  base: number;
  spread: number;
  decimals?: number;
  interval?: number;
}) {
  const reduce = useReducedMotion();
  const [v, setV] = useState(base);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => {
      setV((prev) => {
        const next = prev + (Math.random() - 0.5) * spread * 0.4;
        return Math.min(base + spread, Math.max(base - spread, next));
      });
    }, interval);
    return () => clearInterval(t);
  }, [reduce, base, spread, interval]);
  return <span className="tabular-nums">{v.toFixed(decimals)}</span>;
}
