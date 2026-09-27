/**
 * ─────────────────────────────────────────────────────────────
 *  SECTION COPY — mission, engineering workflow, goals, Vietnam.
 * ─────────────────────────────────────────────────────────────
 */

export const missionCards = [
  {
    id: "engineer",
    index: "01",
    title: "Engineer",
    tagline: "Design. Analyse. Test. Improve.",
    body: "Every decision on the car is backed by research, simulation and track data — then questioned again.",
  },
  {
    id: "create",
    index: "02",
    title: "Create",
    tagline: "Transform ideas into technology, identity and experiences.",
    body: "Engineering, brand, media and enterprise are designed with the same care as the car itself.",
  },
  {
    id: "impact",
    index: "03",
    title: "Impact",
    tagline: "Use our journey to inspire and contribute to our community.",
    body: "Workshops, outreach and open resources turn one team's season into something others can build on.",
  },
];

export const whyStory = {
  lead: "Serious Racing represents the mindset we bring to every challenge.",
  lines: [
    "We take our engineering seriously.",
    "We take our responsibilities seriously.",
    "We take our opportunity to represent Vietnam seriously.",
  ],
  turn: "But being serious does not mean being afraid to experiment.",
  close: "It means caring enough to keep improving.",
};

export const vietnamThemes = [
  { id: "creativity", title: "Vietnamese creativity", body: "A culture of making, adapting and solving problems with what you have." },
  { id: "tech", title: "Rapid technological growth", body: "One of the fastest-moving technology landscapes in Asia." },
  { id: "young", title: "Young innovators", body: "A generation ready to build, not just use, new technology." },
  { id: "potential", title: "Engineering potential", body: "Talent that deserves to be seen on international stages." },
  { id: "identity", title: "Cultural identity", body: "Heritage carried forward — modern, confident, our own." },
  { id: "ambition", title: "International ambition", body: "Built here, measured against the best in the world." },
];

export type EngineeringStep = {
  id: string;
  title: string;
  kicker: string;
  body: string;
  tools: string[];
  output: string;
  visual: "wire" | "cfd" | "render" | "photo";
  expected: string;
  image?: string;
};

export const engineeringSteps: EngineeringStep[] = [
  {
    id: "research",
    title: "Research",
    kicker: "Understand the problem",
    body: "Regulations, physics and benchmarking define where performance can actually be found — before a single line is drawn.",
    tools: ["Regulations matrix", "Benchmarking", "Physics models"],
    output: "Design targets",
    visual: "photo",
    expected: "/images/engineering/research.jpg",
  },
  {
    id: "cad",
    title: "CAD",
    kicker: "Show our digital design process",
    body: "Parametric CAD models turn concepts into precise geometry. Key regulation dimensions are driven by parameters, so every iteration stays legal.",
    tools: ["Parametric modelling", "Surface design", "Assemblies"],
    output: "3D model + drawings",
    visual: "wire",
    expected: "/images/engineering/cad-01.jpg",
  },
  {
    id: "cfd",
    title: "CFD",
    kicker: "Analyse airflow & aerodynamic performance",
    body: "A virtual wind tunnel reveals pressure, velocity and wake. We compare drag and lift between iterations and keep only what the data supports.",
    tools: ["Meshing", "Flow simulation", "Post-processing"],
    output: "Cd, lift, flow plots",
    visual: "cfd",
    expected: "/images/engineering/cfd-01.jpg",
  },
  {
    id: "prototype",
    title: "Prototype",
    kicker: "Make it real, fast",
    body: "3D-printed and machined prototypes test fit, finish and assembly — and expose problems simulation cannot.",
    tools: ["3D printing", "Test fits", "Rapid iteration"],
    output: "Physical prototype",
    visual: "photo",
    expected: "/images/engineering/prototype-01.jpg",
  },
  {
    id: "test",
    title: "Test",
    kicker: "Let data decide",
    body: "Repeatable track runs and measurements show whether a change actually makes the car faster. Results feed straight back into design.",
    tools: ["Track runs", "Timing data", "Alignment checks"],
    output: "Performance data",
    visual: "photo",
    expected: "/images/engineering/testing-01.jpg",
  },
  {
    id: "refine",
    title: "Refine",
    kicker: "Close the loop",
    body: "Test results and CFD are compared, the model is updated and the cycle runs again — each loop a little faster than the last.",
    tools: ["Design review", "Correlation", "Iteration log"],
    output: "Updated design",
    visual: "render",
    expected: "/images/engineering/refine.jpg",
  },
  {
    id: "manufacture",
    title: "Manufacture",
    kicker: "From digital to physical",
    body: "CAM toolpaths drive the CNC router that machines the body. Wings and wheels are produced, finished and assembled to tight tolerances.",
    tools: ["CAM", "CNC machining", "Finishing & paint"],
    output: "Race car",
    visual: "photo",
    expected: "/images/engineering/manufacturing-01.jpg",
  },
];

export const goals = [
  { number: "01", title: "Build a competitive car", body: "A car designed, tested and refined to race at the front.", angle: 20, radius: 0.72 },
  { number: "02", title: "Represent Vietnam with pride", body: "Carry our country's name onto an international grid.", angle: 95, radius: 0.5 },
  { number: "03", title: "Create meaningful community impact", body: "Measured outcomes, not just good intentions.", angle: 165, radius: 0.82 },
  { number: "04", title: "Inspire future engineers", body: "Show younger students that this path is open to them.", angle: 240, radius: 0.6 },
  { number: "05", title: "Build a legacy beyond one season", body: "Knowledge, mentoring and a team that continues.", angle: 310, radius: 0.35 },
];
