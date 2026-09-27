/**
 * ─────────────────────────────────────────────────────────────
 *  THE TEAM — replace every placeholder with real details.
 *
 *  Photos: save portrait photos (4:5, ≈ 1000 × 1250 px, JPG/WebP)
 *  in /public/images/team/ and set `photo`, e.g.
 *     photo: "/images/team/member-01.jpg"
 *  Until then, a styled placeholder shows the expected file path.
 * ─────────────────────────────────────────────────────────────
 */

export type Department = "leadership" | "engineering" | "enterprise" | "media";

export const departments: { id: Department; label: string; description: string }[] = [
  { id: "leadership", label: "Leadership", description: "Direction, planning and coordination." },
  { id: "engineering", label: "Engineering", description: "Design, analysis and manufacturing." },
  { id: "enterprise", label: "Enterprise", description: "Partners, budget and marketing." },
  { id: "media", label: "Media", description: "Storytelling, content and identity." },
];

export type TeamMember = {
  id: string;
  number: string;
  name: string;
  role: string;
  department: Department;
  photo?: string;
  expectedPhoto: string;
  bio: string;
  responsibilities: string[];
  quote: string;
  skills: string[];
  contribution: string;
  placeholder?: boolean;
};

export const team: TeamMember[] = [
  {
    id: "principal",
    number: "01",
    name: "Team Member 01",
    role: "Team Principal",
    department: "leadership",
    expectedPhoto: "/images/team/member-01.jpg",
    bio: "Sets the direction of the team and keeps every department moving towards the same finish line.",
    responsibilities: ["Team strategy and vision", "Final decisions and priorities", "Representing the team to judges and partners"],
    quote: "PLACEHOLDER — a short personal quote.",
    skills: ["Leadership", "Communication", "Strategy"],
    contribution: "PLACEHOLDER — describe this member's biggest contribution to Serious Racing.",
    placeholder: true,
  },
  {
    id: "engineering",
    number: "02",
    name: "Team Member 02",
    role: "Engineering Lead",
    department: "engineering",
    expectedPhoto: "/images/team/member-02.jpg",
    bio: "Owns the car's performance — from aerodynamic concept to CFD validation.",
    responsibilities: ["Aerodynamic concept", "CFD analysis", "Engineering documentation"],
    quote: "PLACEHOLDER — a short personal quote.",
    skills: ["CFD", "Aerodynamics", "Data analysis"],
    contribution: "PLACEHOLDER — describe this member's biggest contribution to Serious Racing.",
    placeholder: true,
  },
  {
    id: "design",
    number: "03",
    name: "Team Member 03",
    role: "Design Engineer",
    department: "engineering",
    expectedPhoto: "/images/team/member-03.jpg",
    bio: "Turns concepts into precise CAD geometry that can actually be manufactured.",
    responsibilities: ["CAD modelling", "Design iterations", "Technical drawings"],
    quote: "PLACEHOLDER — a short personal quote.",
    skills: ["CAD", "Surface modelling", "Rendering"],
    contribution: "PLACEHOLDER — describe this member's biggest contribution to Serious Racing.",
    placeholder: true,
  },
  {
    id: "manufacturing",
    number: "04",
    name: "Team Member 04",
    role: "Manufacturing Engineer",
    department: "engineering",
    expectedPhoto: "/images/team/member-04.jpg",
    bio: "Takes the design from screen to workshop — machining, finishing and assembly.",
    responsibilities: ["CAM & CNC machining", "3D printing", "Assembly and quality checks"],
    quote: "PLACEHOLDER — a short personal quote.",
    skills: ["CNC", "3D printing", "Precision finishing"],
    contribution: "PLACEHOLDER — describe this member's biggest contribution to Serious Racing.",
    placeholder: true,
  },
  {
    id: "enterprise",
    number: "05",
    name: "Team Member 05",
    role: "Enterprise Manager",
    department: "enterprise",
    expectedPhoto: "/images/team/member-05.jpg",
    bio: "Builds the partnerships and budget that make an ambitious season possible.",
    responsibilities: ["Sponsorship & partnerships", "Budget management", "Pit display planning"],
    quote: "PLACEHOLDER — a short personal quote.",
    skills: ["Negotiation", "Finance", "Presentation"],
    contribution: "PLACEHOLDER — describe this member's biggest contribution to Serious Racing.",
    placeholder: true,
  },
  {
    id: "marketing",
    number: "06",
    name: "Team Member 06",
    role: "Marketing Lead",
    department: "enterprise",
    expectedPhoto: "/images/team/member-06.jpg",
    bio: "Shapes how the world sees Serious Racing — brand, campaigns and community reach.",
    responsibilities: ["Brand identity", "Social media strategy", "Outreach campaigns"],
    quote: "PLACEHOLDER — a short personal quote.",
    skills: ["Branding", "Strategy", "Copywriting"],
    contribution: "PLACEHOLDER — describe this member's biggest contribution to Serious Racing.",
    placeholder: true,
  },
  {
    id: "media",
    number: "07",
    name: "Team Member 07",
    role: "Media & Content",
    department: "media",
    expectedPhoto: "/images/team/member-07.jpg",
    bio: "Captures the journey — photography, film and the stories behind the car.",
    responsibilities: ["Photography & video", "Journal articles", "Graphic design"],
    quote: "PLACEHOLDER — a short personal quote.",
    skills: ["Photography", "Video editing", "Motion design"],
    contribution: "PLACEHOLDER — describe this member's biggest contribution to Serious Racing.",
    placeholder: true,
  },
  {
    id: "pm",
    number: "08",
    name: "Team Member 08",
    role: "Project Manager",
    department: "leadership",
    expectedPhoto: "/images/team/member-08.jpg",
    bio: "Keeps the season on schedule — timelines, deadlines and the CAS record.",
    responsibilities: ["Project timeline", "Meeting coordination", "CAS documentation"],
    quote: "PLACEHOLDER — a short personal quote.",
    skills: ["Planning", "Organisation", "Risk management"],
    contribution: "PLACEHOLDER — describe this member's biggest contribution to Serious Racing.",
    placeholder: true,
  },
];
