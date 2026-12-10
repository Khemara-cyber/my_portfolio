# Khemara — Portfolio

Personal portfolio of Srun Chankhemara. Next.js 16 (App Router, Cache Components),
TypeScript strict, Tailwind CSS v4, GSAP + ScrollTrigger, Motion. Native scrolling.

## Setup

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## Editing content

All content lives in `/data`. Components never hard-code copy.

| File | What it holds |
| --- | --- |
| `data/site.ts` | Name, role, domain, email, socials, nav, CV path, location |
| `data/projects.ts` | Projects and case-study copy |
| `data/experience.ts` | Education and timeline |
| `data/skills.ts` | "What I work with" groups |
| `data/about.ts` | Photo, bio, "How I work", languages, interests |

Placeholders are written as `[TODO: …]`. **See `TODO.md` for the full checklist.**
Replace `public/cv/khemara-cv.pdf` with your CV and set `site.cv.isPlaceholder = false`.

## Environment

| Variable | Effect |
| --- | --- |
| `CONTACT_DELIVERY=on` | Turns the contact form's real sending on. Leave unset until `lib/contact.ts` actually delivers; until then the form opens the visitor's email app. |

## SEO

`app/sitemap.ts`, `app/robots.ts`, generated social images (`app/opengraph-image.tsx`,
`app/work/[slug]/opengraph-image.tsx`), `app/icon.svg`, `app/apple-icon.tsx`, and
JSON-LD (`lib/seo.ts`: Person on the home page, CreativeWork on case studies).
Every URL is built from `site.url` in `data/site.ts`.

## Motion and accessibility

Fast and scroll-linked, like apple.com. Timings live in `lib/motion.ts`,
`lib/intro.ts` and the "Intro system" block in `app/globals.css`.

| Effect | Timing |
| --- | --- |
| Preloader (home, once per session, click or key skips) | under 1s |
| Hero: grid lines, per-character name, clock, photo, badge, spec | all done by 0.9s |
| Scroll reveals | 300–500ms, start at 85% of the viewport |
| Page change: new page fades in (old page removed at once) | 200ms, opacity only |
| NexHire zoom-in / "build" zoom-out | pinned 130% / 120% of the viewport, scrub 1:1 |
| Selected Work horizontal row (≥1024px only) | pinned at most 150% of the viewport, scrub 1:1 |
| 3D tilt on project images | 10° → 0, finished 30% into the screen |
| Statement highlight | scrub 0.3 |
| Count-up numbers | 0.7s |
| "Open to work" badge | 9s per turn (3s on hover) |
| Tech marquee | 34s / 40s per loop, steady |
| Project carousel | 4.5s per slide, 400ms change; pause button, stops on hover/focus |
| Lenis smooth scroll (fine pointer only) | lerp 0.15 |
| Hovers | 150ms |

- `prefers-reduced-motion`: no preloader, pins, scrubs, carousel autoplay or
  smooth scroll; fade-only reveals.
- Without JavaScript, all content is visible.
- System cursor; no magnetic buttons or mouse-follow images. Focus shows the same state as hover.
- Placeholders (`[TODO …]`) are never rendered: `filled()` in `lib/content.ts`
  hides them. Email links appear once `site.email` is real; résumé links once
  `site.cv.isPlaceholder` is false.

## Structure

```
app/                 routes
components/layout    nav, mobile menu, footer
components/ui        buttons, links, theme toggle, ornament, media frames
components/motion    page fade, reveal, the two scroll scenes
components/sections  page sections
components/providers Motion config (respects reduced motion)
lib/                 gsap setup, motion constants, hooks, utils, SEO, contact stub
data/                typed content (swap for a DB later without touching UI)
```

## Design tokens

Defined as CSS variables in `app/globals.css` (dark default, light via `data-theme`).
Accent text uses `--accent-ink` so it passes WCAG AA in both themes.
