/**
 * ─────────────────────────────────────────────────────────────
 *  SPONSORS — partner wall.
 *
 *  Logos: SVG or transparent PNG in /public/images/sponsors/
 *  (white/monochrome versions look best on the dark background).
 *  Set `logo: "/images/sponsors/<file>.svg"` and fill the details.
 *  Leave `available: true` for open slots — they act as a call
 *  to action for new partners.
 * ─────────────────────────────────────────────────────────────
 */

export type Tier = "title" | "technology" | "engineering" | "community";

export const tiers: { id: Tier; label: string; description: string }[] = [
  { id: "title", label: "Title Partner", description: "Naming rights and the most visible position on the car and team kit." },
  { id: "technology", label: "Technology Partner", description: "Software, hardware and digital tools." },
  { id: "engineering", label: "Engineering Partner", description: "Manufacturing, materials and technical mentoring." },
  { id: "community", label: "Community Partner", description: "Supporting our outreach and CAS projects." },
];

export type Sponsor = {
  id: string;
  tier: Tier;
  name: string;
  logo?: string;
  contribution: string;
  website?: string;
  description: string;
  available?: boolean;
};

export const sponsors: Sponsor[] = [
  {
    id: "title-1",
    tier: "title",
    name: "Your Company Here",
    contribution: "Title partnership",
    description: "Put your name on a car built to represent Vietnam on an international stage.",
    available: true,
  },
  {
    id: "tech-1",
    tier: "technology",
    name: "Technology Partner",
    contribution: "Software / hardware",
    description: "CAD, CFD and computing resources that power our engineering.",
    available: true,
  },
  {
    id: "tech-2",
    tier: "technology",
    name: "Technology Partner",
    contribution: "Digital tools",
    description: "Tools that help us design, collaborate and share our story.",
    available: true,
  },
  {
    id: "eng-1",
    tier: "engineering",
    name: "Engineering Partner",
    contribution: "Manufacturing",
    description: "Machining, 3D printing and materials for the race car.",
    available: true,
  },
  {
    id: "eng-2",
    tier: "engineering",
    name: "Engineering Partner",
    contribution: "Mentoring",
    description: "Industry expertise and feedback on our engineering decisions.",
    available: true,
  },
  {
    id: "eng-3",
    tier: "engineering",
    name: "Engineering Partner",
    contribution: "Testing",
    description: "Facilities and equipment for track and wind testing.",
    available: true,
  },
  {
    id: "com-1",
    tier: "community",
    name: "Community Partner",
    contribution: "Outreach",
    description: "Helping us bring STEM workshops to more schools.",
    available: true,
  },
  {
    id: "com-2",
    tier: "community",
    name: "Community Partner",
    contribution: "Events",
    description: "Venues and events that connect us with the community.",
    available: true,
  },
];
