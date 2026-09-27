/**
 * ─────────────────────────────────────────────────────────────
 *  OUR JOURNEY — the 10-stage season timeline.
 *
 *  period:   replace "TBC" with the real month, e.g. "Mar 2026"
 *  status:   "complete" | "active" | "upcoming"
 *  progress: 0–100
 *  media:    optional images (put files in /public/images/engineering/
 *            or /public/images/blog/) and an optional video URL
 *            (YouTube embed URL or a file in /public/).
 * ─────────────────────────────────────────────────────────────
 */

export type TimelineStage = {
  id: string;
  number: string;
  title: string;
  period: string;
  status: "complete" | "active" | "upcoming";
  progress: number;
  summary: string;
  detail: string;
  milestones: string[];
  media?: { src?: string; expected: string; alt: string }[];
  video?: string;
};

export const timeline: TimelineStage[] = [
  {
    id: "idea",
    number: "01",
    title: "The Idea",
    period: "TBC · 2026",
    status: "complete",
    progress: 100,
    summary: "A question, not a car: what could we build if we took engineering seriously?",
    detail:
      "It started as a conversation about what a school project could become if we treated it like a real engineering programme — with deadlines, data, partners and a purpose beyond the result.",
    milestones: ["Competition rules reviewed", "First team meeting", "Season goals drafted"],
    media: [{ expected: "/images/engineering/01-idea.jpg", alt: "Early sketches and team whiteboard" }],
  },
  {
    id: "team",
    number: "02",
    title: "The Team",
    period: "TBC · 2026",
    status: "complete",
    progress: 100,
    summary: "Engineers, designers, storytellers and organisers — one crew.",
    detail:
      "We divided responsibilities the way a professional team would: engineering, design, manufacturing, enterprise, marketing and media, all tied together by project management.",
    milestones: ["Roles assigned", "Team identity created", "Working rhythm set"],
    media: [{ expected: "/images/team/team-group.jpg", alt: "Serious Racing team group photo" }],
  },
  {
    id: "research",
    number: "03",
    title: "Research",
    period: "TBC · 2026",
    status: "complete",
    progress: 100,
    summary: "Regulations, physics and every car we could find.",
    detail:
      "We studied the technical regulations line by line, the physics of a CO₂-powered launch and the design choices of past competitors to understand where the real gains are.",
    milestones: ["Regulation matrix", "Benchmark study", "Design targets defined"],
  },
  {
    id: "design",
    number: "04",
    title: "Design",
    period: "TBC · 2026",
    status: "complete",
    progress: 100,
    summary: "Concepts become precise CAD geometry.",
    detail:
      "Multiple concepts were modelled in CAD and scored against our targets for drag, mass, stability and manufacturability before one direction was chosen.",
    milestones: ["Concept sketches", "CAD model v1", "Design review"],
    media: [{ expected: "/images/engineering/cad-01.jpg", alt: "CAD model of the car" }],
  },
  {
    id: "cfd",
    number: "05",
    title: "CFD & Analysis",
    period: "TBC · 2026",
    status: "active",
    progress: 70,
    summary: "Airflow, pressure and wake — measured before we cut anything.",
    detail:
      "Computational fluid dynamics lets us see air that is otherwise invisible. We compare iterations by drag, lift and wake size and only keep changes the data supports.",
    milestones: ["Mesh study", "Baseline simulation", "Iteration comparison"],
    media: [{ expected: "/images/engineering/cfd-01.jpg", alt: "CFD pressure plot" }],
  },
  {
    id: "prototype",
    number: "06",
    title: "Prototyping",
    period: "TBC · 2026",
    status: "active",
    progress: 40,
    summary: "The first physical car — and the first surprises.",
    detail:
      "Prototypes show what simulation cannot: fit, finish, alignment and how the car behaves on a real track.",
    milestones: ["3D-printed test parts", "Prototype body", "Fit check"],
  },
  {
    id: "manufacturing",
    number: "07",
    title: "Manufacturing",
    period: "TBC · 2026",
    status: "upcoming",
    progress: 0,
    summary: "CNC machining, finishing and assembly.",
    detail:
      "The final body is machined, finished and assembled with wheels, wings and bearings — with every dimension checked against the regulations.",
    milestones: ["CAM toolpaths", "CNC machining", "Finish & paint"],
  },
  {
    id: "testing",
    number: "08",
    title: "Testing",
    period: "TBC · 2026",
    status: "upcoming",
    progress: 0,
    summary: "Track runs, data and refinement.",
    detail:
      "Repeatable test runs show whether our changes actually make the car faster. The data decides what goes into the race car.",
    milestones: ["Track runs", "Reaction-time practice", "Final setup"],
  },
  {
    id: "competition",
    number: "09",
    title: "Competition",
    period: "TBC · 2027",
    status: "upcoming",
    progress: 0,
    summary: "Racing, judging, presenting — representing Vietnam.",
    detail:
      "Competition day brings everything together: the car on track, the portfolio, the pit display and the verbal presentation to the judges.",
    milestones: ["Scrutineering", "Race heats", "Presentation to judges"],
  },
  {
    id: "future",
    number: "10",
    title: "The Future",
    period: "Beyond 2027",
    status: "upcoming",
    progress: 0,
    summary: "A legacy that outlasts one season.",
    detail:
      "We want to leave behind documentation, workshops and mentoring so the next generation of Vietnamese students starts further ahead than we did.",
    milestones: ["Knowledge handover", "Mentoring programme", "Next season"],
  },
];
