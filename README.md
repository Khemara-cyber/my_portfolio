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

Motion is kept to three moments; everything else is static or one quick
reveal (opacity + 12px, 400ms, starting when an element reaches 85% of the viewport).

1. Hero name: two lines rise in, done in under 0.8s.
2. NexHire: the screenshot grows from 84% to full width over one screen of scroll (≥768px).
3. Selected Work: pinned horizontal scroll, scrubbed 1:1 (≥1024px).

Easing is `cubic-bezier(0.16, 1, 0.3, 1)`; hovers are 150ms; route changes fade in over 250ms.

- `prefers-reduced-motion`: no pinned or scrubbed scenes (Selected Work stacks
  vertically), fade-only reveals.
- Without JavaScript, all content is visible (scroll reveals are disabled by a `noscript` style).
- System cursor, native scroll, no magnetic or mouse-follow effects. Focus shows the same state as hover.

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
