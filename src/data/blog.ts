/**
 * ─────────────────────────────────────────────────────────────
 *  THE SERIOUS JOURNAL — blog posts.
 *
 *  To add a post, copy an object below and change:
 *    slug      → URL: /blog/<slug>/
 *    date      → "YYYY-MM-DD"
 *    cover     → "/images/blog/<file>.jpg" (16:9, ≈ 1600 × 900 px)
 *    body      → a list of blocks: p, h2, quote, list, image
 *  Posts are sorted by date automatically (newest first).
 *  `sample: true` marks starter articles to rewrite or delete.
 * ─────────────────────────────────────────────────────────────
 */

export const categories = [
  "Engineering",
  "Team",
  "Vietnam",
  "CAS",
  "Competition",
  "Behind the Scenes",
  "Design",
] as const;

export type Category = (typeof categories)[number];

export type Block =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[] }
  | { type: "image"; src?: string; expected: string; alt: string; caption?: string };

export type Post = {
  slug: string;
  title: string;
  category: Category;
  date: string;
  author: string;
  excerpt: string;
  cover?: string;
  expectedCover: string;
  featured?: boolean;
  sample?: boolean;
  body: Block[];
};

const posts: Post[] = [
  {
    slug: "building-our-first-car",
    title: "Building Our First F1 in Schools Car",
    category: "Engineering",
    date: "2026-09-20",
    author: "Serious Racing Engineering",
    excerpt:
      "From a block of foam and a rulebook to a machine that covers 20 metres in about a second. Here is how the first car came together.",
    expectedCover: "/images/blog/first-car.jpg",
    featured: true,
    sample: true,
    body: [
      { type: "p", text: "We started with an idea. Then we turned it into a design. The design became a prototype. The prototype became a machine." },
      { type: "p", text: "Building a car for F1 in Schools / STEM Racing looks simple from the outside: a small body, four wheels, a CO₂ cartridge and a straight track. Up close, it is a tight engineering problem. Every gram, every millimetre and every surface has a cost." },
      { type: "h2", text: "Start with the rules" },
      { type: "p", text: "Before opening CAD, we read the technical regulations and turned them into a checklist of dimensions, tolerances and zones. That list became the boundary of everything we designed." },
      { type: "list", items: ["Define every regulation dimension as a design parameter", "Set targets for mass, drag and stability", "Decide what can be tested, and how"] },
      { type: "h2", text: "Design for the data" },
      { type: "p", text: "Each concept was modelled, simulated and compared. The version we kept was not the one that looked the fastest — it was the one the numbers supported." },
      { type: "image", expected: "/images/blog/first-car-cad.jpg", alt: "CAD model of the first car", caption: "Early CAD model — replace with the team's own screenshot." },
      { type: "quote", text: "What can a team of students build when engineering becomes more than a classroom exercise?" },
      { type: "p", text: "This is the first entry in the Serious Journal. We will document the whole season here — the wins, the failures and everything we learn in between." },
    ],
  },
  {
    slug: "why-vietnam-is-part-of-our-identity",
    title: "Why We Chose Vietnam as Part of Our Identity",
    category: "Vietnam",
    date: "2026-09-12",
    author: "Serious Racing Media",
    excerpt: "Vietnam is not just where we are from. It is part of what we are trying to show the world.",
    expectedCover: "/images/blog/vietnam-identity.jpg",
    sample: true,
    body: [
      { type: "p", text: "When we designed the identity for Serious Racing, one decision came first: Vietnam would not be a footnote. It would be part of the brand." },
      { type: "h2", text: "More than a location" },
      { type: "p", text: "Vietnam is changing fast. New industries, new technology and a generation of young people who want to build things. We want our team to reflect that energy." },
      { type: "quote", text: "From Vietnam. For the world." },
      { type: "h2", text: "Modern, not stereotypical" },
      { type: "p", text: "Our visual language borrows carefully: the red of the flag as an accent, a touch of gold, geometry inspired by the Đông Sơn bronze drums, and Be Vietnam Pro — a typeface designed in Vietnam — for our text." },
      { type: "p", text: "The goal is simple. When someone sees Serious Racing, they should see a Vietnamese team that belongs on an international grid." },
    ],
  },
  {
    slug: "inside-our-cfd-process",
    title: "Inside Our CFD Process",
    category: "Engineering",
    date: "2026-09-05",
    author: "Serious Racing Engineering",
    excerpt: "How we use computational fluid dynamics to see invisible air — and why we trust data over instinct.",
    expectedCover: "/images/blog/cfd-process.jpg",
    sample: true,
    body: [
      { type: "p", text: "Air is invisible, but on a car this small it decides almost everything. Computational fluid dynamics (CFD) lets us see it." },
      { type: "h2", text: "The workflow" },
      { type: "list", items: ["Export the CAD geometry", "Build a virtual wind tunnel and mesh", "Run the simulation at race speed", "Compare drag, lift and wake between iterations"] },
      { type: "image", expected: "/images/blog/cfd-pressure.jpg", alt: "CFD pressure plot of the car", caption: "Pressure distribution — replace with a real CFD export." },
      { type: "h2", text: "Trust, then verify" },
      { type: "p", text: "Simulation is only as good as its setup. We run mesh-independence checks and compare CFD trends with physical track tests before we believe a result." },
      { type: "quote", text: "The best change is the one the data supports — not the one that looks fastest." },
    ],
  },
  {
    slug: "from-classroom-to-racetrack",
    title: "From Classroom to Racetrack",
    category: "Team",
    date: "2026-08-28",
    author: "Serious Racing",
    excerpt: "How a group of students organised themselves like a professional engineering team.",
    expectedCover: "/images/blog/classroom-racetrack.jpg",
    sample: true,
    body: [
      { type: "p", text: "The hardest part of the season was not the aerodynamics. It was learning to work like a real team." },
      { type: "h2", text: "Roles, rhythm, responsibility" },
      { type: "p", text: "We split into departments — engineering, enterprise and media — with a project manager keeping everything connected. Weekly reviews made problems visible early." },
      { type: "list", items: ["Clear owners for every task", "Shared timeline everyone can see", "Short weekly reviews, long focused work sessions"] },
      { type: "p", text: "Taking it seriously did not make it less fun. It made it possible." },
    ],
  },
  {
    slug: "engineering-for-community-impact",
    title: "Engineering for Community Impact",
    category: "CAS",
    date: "2026-08-20",
    author: "Serious Racing",
    excerpt: "Why our finish line is not only the racetrack — and how F1 in Schools connects to Creativity, Activity and Service.",
    expectedCover: "/images/blog/community-impact.jpg",
    sample: true,
    body: [
      { type: "p", text: "A fast car is a good result. A younger student who decides to study engineering because of our workshop is a better one." },
      { type: "h2", text: "Creativity, Activity, Service" },
      { type: "p", text: "Our season naturally covers all three strands of CAS: we create — cars, brands and media; we act — through events, workshops and competition; and we serve — by sharing what we learn." },
      { type: "quote", text: "The fastest car means little if the journey doesn't move anyone else forward." },
      { type: "p", text: "Each community project is documented on this site with what we did, the impact we measured and what we learned." },
    ],
  },
  {
    slug: "lessons-from-our-first-prototype",
    title: "What We Learned From Our First Prototype",
    category: "Behind the Scenes",
    date: "2026-08-10",
    author: "Serious Racing Manufacturing",
    excerpt: "Our first physical prototype taught us more in one afternoon than a week of simulation. Here is what went wrong — and what we changed.",
    expectedCover: "/images/blog/first-prototype.jpg",
    sample: true,
    body: [
      { type: "p", text: "The prototype looked right on screen. On the bench, it told a different story." },
      { type: "h2", text: "Three lessons" },
      { type: "list", items: ["Tolerances matter more than we expected", "Surface finish changes real-world drag", "Alignment must be measured, not assumed"] },
      { type: "image", expected: "/images/blog/prototype-bench.jpg", alt: "First prototype on the workbench" },
      { type: "p", text: "Every failure on a prototype is a failure we do not have on race day. That is why we build them." },
    ],
  },
];

/** Posts sorted newest first. */
export const allPosts: Post[] = [...posts].sort((a, b) => (a.date < b.date ? 1 : -1));

export function getPost(slug: string) {
  return allPosts.find((p) => p.slug === slug);
}

/** Estimated reading time in minutes (≈ 200 wpm). */
export function readingTime(post: Post) {
  const words = post.body
    .map((b) => (b.type === "list" ? b.items.join(" ") : "text" in b ? b.text : b.caption ?? ""))
    .join(" ")
    .split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export function formatDate(date: string) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
