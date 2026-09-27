/**
 * ─────────────────────────────────────────────────────────────
 *  CAS & COMMUNITY — Creativity, Activity and Service.
 *
 *  Photos: /public/images/blog/ or /public/images/vietnam/
 *  Add `photos: [{ src: "/images/...", alt: "..." }]` per project.
 * ─────────────────────────────────────────────────────────────
 */

export type Pillar = "creativity" | "activity" | "service";

export const pillars: { id: Pillar; letter: string; title: string; body: string; examples: string[] }[] = [
  {
    id: "creativity",
    letter: "C",
    title: "Creativity",
    body: "Using engineering, design, media, branding and problem-solving to transform ideas into reality.",
    examples: ["Car design & CAD", "Team identity", "Films and journal"],
  },
  {
    id: "activity",
    letter: "A",
    title: "Activity",
    body: "The discipline, teamwork, events, workshops, competitions and physical effort involved in our journey.",
    examples: ["Workshop sessions", "Competition days", "Event logistics"],
  },
  {
    id: "service",
    letter: "S",
    title: "Service",
    body: "Giving back by sharing STEM knowledge, inspiring younger students and contributing to our community.",
    examples: ["STEM workshops", "School outreach", "Fundraising"],
  },
];

export type CasProject = {
  id: string;
  title: string;
  date: string;
  pillars: Pillar[];
  description: string;
  impact: string;
  lessons: string;
  photos: { src?: string; expected: string; alt: string }[];
  placeholder?: boolean;
};

export const casProjects: CasProject[] = [
  {
    id: "stem-workshops",
    title: "STEM Workshops",
    date: "PLACEHOLDER — Date",
    pillars: ["service", "creativity"],
    description:
      "Hands-on sessions where younger students design, build and race their own simple cars — learning the basics of aerodynamics by doing.",
    impact: "PLACEHOLDER — e.g. 40 students across 3 sessions.",
    lessons: "PLACEHOLDER — what did the team learn about teaching and explaining engineering?",
    photos: [{ expected: "/images/vietnam/workshop-01.jpg", alt: "Students building cars at a STEM workshop" }],
    placeholder: true,
  },
  {
    id: "school-outreach",
    title: "School Outreach",
    date: "PLACEHOLDER — Date",
    pillars: ["service", "activity"],
    description:
      "Visiting schools to present the F1 in Schools / STEM Racing programme and show students a clear path into engineering.",
    impact: "PLACEHOLDER — schools visited, students reached.",
    lessons: "PLACEHOLDER — lessons learned.",
    photos: [{ expected: "/images/vietnam/outreach-01.jpg", alt: "Team presenting at a school" }],
    placeholder: true,
  },
  {
    id: "engineering-education",
    title: "Engineering Education",
    date: "PLACEHOLDER — Date",
    pillars: ["creativity", "service"],
    description:
      "Open resources — short videos and guides — explaining CAD, CFD and manufacturing in Vietnamese and English.",
    impact: "PLACEHOLDER — views, downloads or schools using the resources.",
    lessons: "PLACEHOLDER — lessons learned.",
    photos: [{ expected: "/images/blog/education-01.jpg", alt: "Recording an engineering explainer video" }],
    placeholder: true,
  },
  {
    id: "community-events",
    title: "Community Events",
    date: "PLACEHOLDER — Date",
    pillars: ["activity", "service"],
    description: "Car displays and demo runs at community events to bring engineering out of the classroom.",
    impact: "PLACEHOLDER — visitors engaged.",
    lessons: "PLACEHOLDER — lessons learned.",
    photos: [{ expected: "/images/vietnam/event-01.jpg", alt: "Serious Racing stand at a community event" }],
    placeholder: true,
  },
  {
    id: "environmental",
    title: "Environmental Initiatives",
    date: "PLACEHOLDER — Date",
    pillars: ["service", "creativity"],
    description:
      "Reducing waste in our own manufacturing — recycling prototype material and designing test parts to use less.",
    impact: "PLACEHOLDER — material saved or recycled.",
    lessons: "PLACEHOLDER — lessons learned.",
    photos: [{ expected: "/images/engineering/recycling-01.jpg", alt: "Recycled prototype parts" }],
    placeholder: true,
  },
  {
    id: "fundraising",
    title: "Fundraising",
    date: "PLACEHOLDER — Date",
    pillars: ["activity", "service"],
    description:
      "Fundraising to support the season and to help local schools access the tools they need to start their own STEM teams.",
    impact: "PLACEHOLDER — funds raised and where they went.",
    lessons: "PLACEHOLDER — lessons learned.",
    photos: [{ expected: "/images/vietnam/fundraising-01.jpg", alt: "Fundraising event" }],
    placeholder: true,
  },
];
