/**
 * ─────────────────────────────────────────────────────────────
 *  IMPACT STATISTICS — the single source of truth for every
 *  counter on the site (Vietnam section + Impact section).
 *
 *  Update `value` as the season progresses. Set `placeholder`
 *  to false once a number is real and verified.
 * ─────────────────────────────────────────────────────────────
 */

export type Stat = {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  detail?: string;
  placeholder?: boolean;
};

export const stats: Record<string, Stat> = {
  students: {
    id: "students",
    value: 300,
    suffix: "+",
    label: "Students reached",
    detail: "Through workshops, school visits and outreach events.",
    placeholder: true,
  },
  events: {
    id: "events",
    value: 12,
    label: "Community events",
    detail: "Exhibitions, open days and STEM fairs.",
    placeholder: true,
  },
  hours: {
    id: "hours",
    value: 1500,
    suffix: "+",
    label: "Engineering hours",
    detail: "Research, CAD, CFD, manufacturing and testing.",
    placeholder: true,
  },
  projects: {
    id: "projects",
    value: 8,
    label: "Projects completed",
    detail: "Car iterations, community projects and media campaigns.",
    placeholder: true,
  },
  communityProjects: {
    id: "communityProjects",
    value: 6,
    label: "Community projects",
    placeholder: true,
  },
  workshops: {
    id: "workshops",
    value: 10,
    label: "Workshops delivered",
    placeholder: true,
  },
  countries: {
    id: "countries",
    value: 3,
    label: "Countries reached",
    placeholder: true,
  },
};

/** Which stats appear in each section (by id). */
export const vietnamStatIds = ["students", "communityProjects", "workshops", "hours", "countries"];
export const impactStatIds = ["students", "events", "hours", "projects"];
