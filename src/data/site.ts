/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — edit team-wide details here.
 *  Everything marked PLACEHOLDER should be replaced before launch.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Serious Racing",
  nameUpper: "SERIOUS RACING",
  shortCode: "SR",
  country: "Vietnam",
  countryCode: "VN",
  competition: "F1 in Schools / STEM Racing",
  season: "2026 — 2027",
  tagline: "Engineering the future. Representing Vietnam.",
  motto: "We race for more than the finish line.",
  supporting: "One team. One vision. One nation behind us.",
  description:
    "Serious Racing is a Vietnamese F1 in Schools / STEM Racing team combining engineering, creativity, enterprise and community impact.",

  // Public URL of the deployed site (used for metadata / sharing).
  url: "https://kuboyur.github.io/aerious-racing",

  // PLACEHOLDER — replace with the team's real inbox.
  email: "team@seriousracing.example",

  /**
   * Optional form backend (e.g. a Formspree endpoint such as
   * "https://formspree.io/f/xxxxxxx"). When empty, the contact form
   * opens the visitor's email app with the message pre-filled.
   */
  formEndpoint: "",

  /**
   * While true, the site shows small gold "REPLACE" hints next to
   * placeholder content. Set to false once real content is in.
   */
  showPlaceholderHints: true,

  // PLACEHOLDER handles — update to the real accounts.
  socials: [
    { label: "Instagram", handle: "@seriousracing", href: "https://www.instagram.com/" },
    { label: "YouTube", handle: "Serious Racing", href: "https://www.youtube.com/" },
    { label: "LinkedIn", handle: "Serious Racing", href: "https://www.linkedin.com/" },
    { label: "TikTok", handle: "@seriousracing", href: "https://www.tiktok.com/" },
    { label: "Facebook", handle: "Serious Racing", href: "https://www.facebook.com/" },
  ],
} as const;

export type NavItem = { label: string; href: string; id: string };

export const nav: NavItem[] = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "Our Story", href: "/#story", id: "story" },
  { label: "The Car", href: "/#car", id: "car" },
  { label: "Engineering", href: "/#engineering", id: "engineering" },
  { label: "The Team", href: "/#team", id: "team" },
  { label: "Vietnam", href: "/#vietnam", id: "vietnam" },
  { label: "CAS & Community", href: "/#cas", id: "cas" },
  { label: "Blog", href: "/#blog", id: "blog" },
  { label: "Sponsors", href: "/#sponsors", id: "sponsors" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export const footerLinks: NavItem[] = [
  { label: "Our Story", href: "/#story", id: "story" },
  { label: "Engineering", href: "/#engineering", id: "engineering" },
  { label: "Team", href: "/#team", id: "team" },
  { label: "Vietnam", href: "/#vietnam", id: "vietnam" },
  { label: "CAS", href: "/#cas", id: "cas" },
  { label: "Blog", href: "/blog/", id: "blog" },
  { label: "Sponsors", href: "/#sponsors", id: "sponsors" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

/** Sections shown in the racing HUD (order = page order). */
export const hudSections = [
  { id: "home", label: "Grid" },
  { id: "story", label: "Mission" },
  { id: "vietnam", label: "Vietnam" },
  { id: "journey", label: "Journey" },
  { id: "car", label: "The Machine" },
  { id: "engineering", label: "Engineering" },
  { id: "team", label: "The Team" },
  { id: "cas", label: "CAS // Impact" },
  { id: "impact", label: "Telemetry" },
  { id: "blog", label: "Journal" },
  { id: "sponsors", label: "Partners" },
  { id: "goals", label: "Targets" },
  { id: "contact", label: "Contact" },
];
