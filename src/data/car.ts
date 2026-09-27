/**
 * ─────────────────────────────────────────────────────────────
 *  THE CAR — specifications, hotspots and results.
 *
 *  To use a real render instead of the built-in vector car:
 *    1. Export a side-view render with a transparent background
 *       (≈ 2000 × 720 px, PNG or WebP).
 *    2. Save it as /public/images/car/car-side.png
 *    3. Set `renderImage` below to "/images/car/car-side.png"
 *    4. Nudge hotspot x / y (percent of the image box) to match.
 * ─────────────────────────────────────────────────────────────
 */

export const car = {
  // PLACEHOLDER — the car's official name.
  name: "SR-01",
  renderImage: "" as string, // e.g. "/images/car/car-side.png"
  placeholder: true,
};

export type Spec = {
  id: string;
  label: string;
  value: number;
  decimals?: number;
  unit: string;
  /** 0–1: how full the gauge bar should be. */
  gauge: number;
  note?: string;
  placeholder?: boolean;
};

export const specs: Spec[] = [
  { id: "mass", label: "Mass", value: 52.0, decimals: 1, unit: "g", gauge: 0.42, note: "Without CO₂ cartridge", placeholder: true },
  { id: "cd", label: "Drag coefficient", value: 0.312, decimals: 3, unit: "Cd", gauge: 0.31, note: "CFD, 20 m/s inlet", placeholder: true },
  { id: "downforce", label: "Downforce", value: 0.18, decimals: 2, unit: "N", gauge: 0.18, note: "Net, at race speed", placeholder: true },
  { id: "wheelbase", label: "Wheelbase", value: 130, unit: "mm", gauge: 0.65, placeholder: true },
  { id: "length", label: "Length", value: 210, unit: "mm", gauge: 0.95, placeholder: true },
  { id: "width", label: "Width", value: 65, unit: "mm", gauge: 0.72, placeholder: true },
  { id: "height", label: "Height", value: 38, unit: "mm", gauge: 0.5, placeholder: true },
  { id: "time", label: "Best track time", value: 1.089, decimals: 3, unit: "s", gauge: 0.88, note: "20 m track", placeholder: true },
];

export type Hotspot = {
  id: string;
  label: string;
  /** Position as % of the car image box. */
  x: number;
  y: number;
  title: string;
  body: string;
  metrics: { label: string; value: string }[];
};

export const hotspots: Hotspot[] = [
  {
    id: "aero",
    label: "Aerodynamics",
    x: 50,
    y: 44,
    title: "Aerodynamic concept",
    body: "A low, narrow body that keeps frontal area small and lets air stay attached as it flows towards the rear. Every surface is checked in CFD before it is machined.",
    metrics: [
      { label: "Frontal area", value: "TBC mm²" },
      { label: "Target Cd", value: "< 0.30" },
    ],
  },
  {
    id: "front-wing",
    label: "Front wing",
    x: 9,
    y: 77,
    title: "Front wing",
    body: "The first surface to meet the air. It conditions the flow around the front wheels and sets up everything downstream, while staying stiff enough to survive launch loads.",
    metrics: [
      { label: "Span", value: "TBC mm" },
      { label: "Material", value: "TBC" },
    ],
  },
  {
    id: "rear-wing",
    label: "Rear wing",
    x: 89,
    y: 26,
    title: "Rear wing",
    body: "Balances the car and keeps it stable at speed. The profile is tuned for the smallest drag penalty that still meets the regulations.",
    metrics: [
      { label: "Chord", value: "TBC mm" },
      { label: "Angle", value: "TBC°" },
    ],
  },
  {
    id: "wheels",
    label: "Wheels",
    x: 21.5,
    y: 76,
    title: "Wheels & bearings",
    body: "Lightweight wheels with precision bearings to cut rolling resistance. Alignment is measured on every build, because a few tenths of a millimetre show up on the clock.",
    metrics: [
      { label: "Diameter", value: "TBC mm" },
      { label: "Bearings", value: "TBC" },
    ],
  },
  {
    id: "body",
    label: "Body",
    x: 38,
    y: 62,
    title: "Body & manufacturing",
    body: "Machined from the regulation foam block on a CNC router, then hand-finished and painted. Wall thickness is kept to the minimum that still holds the car's stiffness.",
    metrics: [
      { label: "Process", value: "CNC + finish" },
      { label: "Paint", value: "TBC" },
    ],
  },
  {
    id: "cog",
    label: "CoG",
    x: 60,
    y: 64,
    title: "Centre of gravity",
    body: "Mass is kept low and close to the centreline so the car tracks straight along the tether line and wastes no energy fighting itself.",
    metrics: [
      { label: "From rear axle", value: "TBC mm" },
      { label: "Height", value: "TBC mm" },
    ],
  },
  {
    id: "drag",
    label: "Drag",
    x: 74,
    y: 42,
    title: "Drag reduction",
    body: "The pod around the CO₂ cartridge and the rear of the body are shaped to shrink the wake — the largest single source of drag on a car this size.",
    metrics: [
      { label: "Pressure drag", value: "TBC %" },
      { label: "Skin friction", value: "TBC %" },
    ],
  },
  {
    id: "mass",
    label: "Mass",
    x: 94,
    y: 60,
    title: "Mass & canister housing",
    body: "Lighter cars accelerate harder off the line. We remove material wherever the structure allows, then check against the minimum mass in the regulations.",
    metrics: [
      { label: "Target", value: "TBC g" },
      { label: "Reg. minimum", value: "See rules" },
    ],
  },
];

/** Results tables — replace with real numbers as they come in. */
export const results = {
  cfd: [
    { label: "Iteration A", cd: 0.41 },
    { label: "Iteration B", cd: 0.36 },
    { label: "Iteration C", cd: 0.33 },
    { label: "Iteration D", cd: 0.31 },
  ],
  testing: [
    { label: "Run 1", time: 1.21 },
    { label: "Run 2", time: 1.16 },
    { label: "Run 3", time: 1.12 },
    { label: "Run 4", time: 1.09 },
  ],
  placeholder: true,
};
