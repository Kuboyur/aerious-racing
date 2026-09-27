"use client";

import { motion } from "framer-motion";
import { useId } from "react";
import { car } from "@/data/car";
import { asset } from "@/lib/asset";

/**
 * Vector placeholder of the Serious Racing car (side view, front on the left).
 * Replace with a real render by setting `car.renderImage` in src/data/car.ts.
 * viewBox is 1000 × 380 — hotspot percentages are relative to this box.
 */

export const CAR_PATHS = {
  body: "M38 262 C120 250 220 232 330 222 L450 214 C500 190 560 176 640 172 L835 170 C880 172 918 188 930 214 L932 262 C915 280 880 288 835 290 L300 292 C200 293 100 284 38 262Z",
  pod: "M330 252 C420 240 520 234 640 238 L800 246 C822 252 822 272 800 278 L360 284 C338 282 328 266 330 252Z",
  stripe:
    "M60 257 C200 238 330 229 460 221 C560 203 640 195 760 193 L906 195 L908 204 L760 204 C640 206 560 214 470 231 C340 243 200 253 72 264Z",
  canopy: "M470 214 C500 196 540 186 580 184 L604 196 C562 198 520 206 482 221Z",
  frontWing: "M18 300 L176 295 L179 308 L22 313Z",
  frontPlate: "M28 318 L32 280 C62 272 100 271 122 276 L126 314Z",
  pylon: "M846 174 L870 174 L896 98 L876 98Z",
  rearWing: "M818 92 C870 76 930 74 980 84 L978 105 C930 98 870 100 822 111Z",
  rearPlate: "M902 58 L982 62 L986 150 L930 160Z",
};

const WHEELS = [
  { cx: 215, cy: 288 },
  { cx: 790, cy: 288 },
];

export function CarSVG({
  variant = "render",
  spin = false,
  className = "",
}: {
  variant?: "render" | "wire";
  spin?: boolean;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const g = (n: string) => `${n}-${uid}`;

  if (car.renderImage && variant === "render") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={asset(car.renderImage)}
        alt={`${car.name} — Serious Racing car, side view`}
        className={`h-auto w-full ${className}`}
        width={2000}
        height={760}
      />
    );
  }

  if (variant === "wire") {
    return (
      <svg viewBox="0 0 1000 380" className={className} role="img" aria-label="Wireframe CAD view of the car">
        <g fill="none" stroke="rgba(233,235,239,0.75)" strokeWidth="1.2" vectorEffect="non-scaling-stroke">
          {Object.entries(CAR_PATHS).map(([k, d]) => (
            <path key={k} d={d} stroke={k === "stripe" ? "rgba(255,59,47,0.9)" : undefined} />
          ))}
          {/* Iso-lines: give the CAD surface feel */}
          {[0.25, 0.5, 0.75].map((t) => (
            <path
              key={t}
              d={`M${60 + t * 20} ${262 - t * 6} C200 ${250 - t * 22} 420 ${232 - t * 30} 640 ${238 - t * 56} L${835} ${246 - t * 66}`}
              stroke="rgba(200,204,212,0.28)"
              strokeDasharray="4 5"
            />
          ))}
          {[180, 300, 420, 540, 660, 780, 880].map((x) => (
            <line key={x} x1={x} x2={x} y1={150} y2={300} stroke="rgba(200,204,212,0.12)" />
          ))}
          {WHEELS.map((w) => (
            <g key={w.cx}>
              <circle cx={w.cx} cy={w.cy} r={44} />
              <circle cx={w.cx} cy={w.cy} r={26} stroke="rgba(200,204,212,0.5)" />
              <line x1={w.cx - 50} x2={w.cx + 50} y1={w.cy} y2={w.cy} stroke="rgba(255,59,47,0.5)" strokeDasharray="3 4" />
              <line x1={w.cx} x2={w.cx} y1={w.cy - 50} y2={w.cy + 50} stroke="rgba(255,59,47,0.5)" strokeDasharray="3 4" />
            </g>
          ))}
        </g>
        {/* Dimension line */}
        <g stroke="rgba(201,164,76,0.8)" fill="rgba(201,164,76,0.9)" fontFamily="var(--font-mono)" fontSize="13">
          <line x1="215" x2="790" y1="352" y2="352" />
          <line x1="215" x2="215" y1="344" y2="360" />
          <line x1="790" x2="790" y1="344" y2="360" />
          <text x="502" y="372" textAnchor="middle" stroke="none">
            WHEELBASE
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1000 380" className={className} role="img" aria-label={`${car.name} — Serious Racing car render (placeholder)`}>
      <defs>
        <linearGradient id={g("body")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset="0.35" stopColor="#b9bec7" />
          <stop offset="0.7" stopColor="#4c5058" />
          <stop offset="1" stopColor="#15161a" />
        </linearGradient>
        <linearGradient id={g("pod")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0c0c0f" />
          <stop offset="0.6" stopColor="#1f2127" />
          <stop offset="1" stopColor="#0c0c0f" />
        </linearGradient>
        <linearGradient id={g("red")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7a0f0a" />
          <stop offset="0.5" stopColor="#da251d" />
          <stop offset="1" stopColor="#ff3b2f" />
        </linearGradient>
        <linearGradient id={g("wing")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9ebef" />
          <stop offset="1" stopColor="#3a3d44" />
        </linearGradient>
        <radialGradient id={g("rim")}>
          <stop offset="0" stopColor="#f4f5f7" />
          <stop offset="0.7" stopColor="#8a8f99" />
          <stop offset="1" stopColor="#2a2c31" />
        </radialGradient>
        <radialGradient id={g("shadow")}>
          <stop offset="0" stopColor="#000" stopOpacity="0.9" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={g("sheen")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="500" cy="336" rx="480" ry="16" fill={`url(#${g("shadow")})`} />

      {/* Rear wing (behind body) */}
      <path d={CAR_PATHS.rearPlate} fill="#1a1b20" stroke="rgba(255,255,255,0.12)" />
      <path d={CAR_PATHS.pylon} fill="#2a2c31" />
      <path d={CAR_PATHS.rearWing} fill={`url(#${g("wing")})`} />
      <path d="M822 107 C870 97 930 95 978 101" stroke="#da251d" strokeWidth="3" fill="none" />

      {/* Body */}
      <path d={CAR_PATHS.body} fill={`url(#${g("body")})`} />
      <path d={CAR_PATHS.pod} fill={`url(#${g("pod")})`} />
      <path d={CAR_PATHS.stripe} fill={`url(#${g("red")})`} />
      <path d={CAR_PATHS.canopy} fill="#0a0a0c" stroke="rgba(255,255,255,0.25)" strokeWidth="1" />
      <path d="M120 250 C260 232 420 216 560 190" stroke={`url(#${g("sheen")})`} strokeWidth="2" fill="none" />

      {/* CO₂ canister housing */}
      <ellipse cx="929" cy="236" rx="7" ry="22" fill="#050506" stroke="#8a8f99" strokeWidth="1.5" />

      {/* Livery details */}
      <text x="600" y="268" fill="#e9ebef" fontFamily="var(--font-display)" fontWeight="700" fontSize="22" letterSpacing="2">
        SR·01
      </text>
      <path
        d="M718 252 l3.1 9.5 h10 l-8.1 5.9 3.1 9.5 -8.1 -5.9 -8.1 5.9 3.1 -9.5 -8.1 -5.9 h10z"
        fill="#ffcd00"
        transform="translate(0 -6) scale(1)"
      />
      <text x="410" y="272" fill="rgba(233,235,239,0.55)" fontFamily="var(--font-mono)" fontSize="11" letterSpacing="3">
        SERIOUS RACING · VN
      </text>

      {/* Front wing */}
      <path d={CAR_PATHS.frontPlate} fill="#15161a" stroke="rgba(255,255,255,0.14)" />
      <path d={CAR_PATHS.frontWing} fill={`url(#${g("wing")})`} />
      <path d="M22 311 L178 306" stroke="#da251d" strokeWidth="2.5" />

      {/* Wheels */}
      {WHEELS.map((w) => (
        <g key={w.cx}>
          <circle cx={w.cx} cy={w.cy} r="44" fill="#0b0b0d" stroke="#2a2c31" strokeWidth="3" />
          <circle cx={w.cx} cy={w.cy} r="27" fill={`url(#${g("rim")})`} />
          <g
            style={{
              transformOrigin: `${w.cx}px ${w.cy}px`,
              transformBox: "view-box",
              animation: spin ? "wheel-spin 0.6s linear infinite" : undefined,
            }}
          >
            {[0, 60, 120].map((a) => (
              <rect
                key={a}
                x={w.cx - 1.5}
                y={w.cy - 25}
                width="3"
                height="50"
                fill="#2a2c31"
                transform={`rotate(${a} ${w.cx} ${w.cy})`}
              />
            ))}
          </g>
          <circle cx={w.cx} cy={w.cy} r="6" fill="#da251d" />
        </g>
      ))}
    </svg>
  );
}

/** Outline-only version used for the "draw" phase of the car reveal. */
export function CarOutline({ drawn, className = "" }: { drawn: boolean; className?: string }) {
  const keys = ["body", "frontWing", "frontPlate", "rearWing", "pylon", "rearPlate", "canopy"] as const;
  return (
    <svg viewBox="0 0 1000 380" className={className} aria-hidden>
      <g fill="none" stroke="rgba(255,59,47,0.9)" strokeWidth="1.5">
        {keys.map((k, i) => (
          <motion.path
            key={k}
            d={CAR_PATHS[k]}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={drawn ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.4, delay: i * 0.08, ease: [0.65, 0, 0.35, 1] }}
          />
        ))}
        {WHEELS.map((w, i) => (
          <motion.circle
            key={w.cx}
            cx={w.cx}
            cy={w.cy}
            r={44}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={drawn ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0 }}
            transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }}
          />
        ))}
      </g>
    </svg>
  );
}
