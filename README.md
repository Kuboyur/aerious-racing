# Serious Racing — Website

Official website of **Serious Racing**, a Vietnamese F1 in Schools / STEM Racing team.
*Engineering the future. Representing Vietnam.*

Built with **Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion**, exported as a fully static site
and deployed to GitHub Pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static export → ./out
```

## Editing content (no component code needed)

All content lives in `src/data/`. Change the data, not the components.

| What | File |
| --- | --- |
| Team name, tagline, email, socials, contact-form endpoint, placeholder hints | `src/data/site.ts` |
| Impact numbers (every counter on the site) | `src/data/stats.ts` |
| Car name, specifications, hotspots, CFD & testing results | `src/data/car.ts` |
| Journey timeline (10 stages) | `src/data/timeline.ts` |
| Team members | `src/data/team.ts` |
| CAS pillars & community projects | `src/data/cas.ts` |
| Blog posts (The Serious Journal) | `src/data/blog.ts` |
| Sponsors & tiers | `src/data/sponsors.ts` |
| Mission cards, “Why” story, Vietnam themes, engineering workflow, goals | `src/data/content.ts` |

### Placeholders

Anything that still needs real content is marked:

- In the data files with `PLACEHOLDER`, `TBC` or `placeholder: true`.
- On the site with small gold **◆ REPLACE** hints and image slots that show the exact file path to use.

When everything is real, set `showPlaceholderHints: false` in `src/data/site.ts`.

### Images

Drop files into `public/images/…` and reference them in the data files (paths start with `/images/`):

| Folder | Used for | Suggested size |
| --- | --- | --- |
| `public/images/team/` | Portraits (`photo` in `team.ts`) | 4:5, ~1000×1250 |
| `public/images/car/` | Car render (`renderImage` in `car.ts`) | side view, transparent PNG/WebP, ~2000×760 |
| `public/images/engineering/` | CAD / CFD / prototype / manufacturing / testing | 16:10 or 4:3 |
| `public/images/vietnam/` | Outreach, workshops, events | 4:3 |
| `public/images/blog/` | Article covers & inline images | 16:9, ~1600×900 |
| `public/images/sponsors/` | Sponsor logos (white / monochrome SVG or PNG) | — |

Until a real car render is added, the site uses a built-in vector car (`src/components/ui/CarSVG.tsx`).
If you swap in a render, nudge the hotspot `x`/`y` percentages in `car.ts` so they sit on the right parts.

### Adding a blog post

Copy an entry in `src/data/blog.ts`, give it a new `slug`, `date` (`YYYY-MM-DD`), `category` and `body` blocks
(`p`, `h2`, `quote`, `list`, `image`). It appears on the home page, at `/blog/` and at `/blog/<slug>/` automatically.

### Contact form

Without a backend, the form opens the visitor’s email app pre-filled. To receive submissions directly, create a free
form endpoint (e.g. Formspree) and set `formEndpoint` in `src/data/site.ts`.

## Project structure

```
src/
  app/                 routes: home, /blog, /blog/[slug], 404, layout, page transition
  components/
    sections/          Hero, Mission (+ Why), Vietnam, Journey, CarShowcase, Engineering,
                       Team, CAS (+ ImpactStats), Blog, Sponsors, Goals, Contact
    blog/              BlogCard, BlogExplorer (category filter)
    ui/                Logo, CarSVG, Media (image slots), Panel (dialog), motion helpers
    Navbar, Footer, Chrome (loader, cursor, racing HUD, scroll progress)
  data/                all editable content
  lib/                 hooks (reduced motion, scroll progress, active section)
```

## Accessibility & motion

- Semantic landmarks, one `h1` per page, skip link, keyboard-operable panels (Esc to close, focus trapped and restored).
- `prefers-reduced-motion` is respected everywhere: scroll-pinned scenes become normal sections, the intro loader,
  cursor and looping animations are disabled.

## Deployment

`.github/workflows/static.yml` builds the site and deploys `./out` to GitHub Pages on every push to `main`.
In the repo settings, set **Pages → Source** to **GitHub Actions**. The base path (e.g. `/aerious-racing`) is set
automatically from the Pages configuration.
