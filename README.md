# Srun Chankhemara — portfolio

My personal site: selected projects with case studies, what I build with,
my path so far, a résumé and a contact form. It's in English and Khmer
(`/en`, `/km`).

## Stack

- Next.js 16 (App Router, Cache Components, Turbopack), React 19, TypeScript
- Tailwind CSS v4
- GSAP + ScrollTrigger, Lenis, Motion; an OGL (WebGL) light in the home hero
- next-intl for the two languages
- Resend for the contact form
- Hosted on Vercel

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run start    # serve the build
npm run lint
npm run cv       # rebuild the CV PDF from /cv
```

## Environment

Copy `.env.example` to `.env.local` and fill it in. Both are server-only.

- `RESEND_API_KEY`: sends contact form messages. Without it the form shows
  an error and points to email instead.
- `GITHUB_TOKEN`: read-only token for the contribution heatmap on /lab.
  Without it the heatmap is hidden.

## Folders

```
src/
  app/          routes only (metadata + one component each), globals.css, icons, sitemap
  features/     the page sections and page bodies: home, work, case-study,
                stack, about, journey, lab, contact, resume, not-found
  components/   shared pieces: ui/, layout/ (header, footer, menus), motion/, providers/
  content/      everything you read on the site, in English and Khmer
  i18n/         routing and messages setup for next-intl
  lib/          helpers: motion tokens, GSAP setup, SEO, theme, utils
  proxy.ts      sends visitors to /en or /km
messages/       interface text: en.json and km.json
public/         images, the CV PDF
scripts/cv.mjs  prints /cv to public/cv/Srun-Chankhemara-CV.pdf
```

## How to update content

Text in `src/content` is written as `{ en: "…", km: "…" }`, so both
languages sit side by side. Anything still marked `[TODO: …]` is hidden on
the site until it's filled in.

| To change | Edit |
| --- | --- |
| Name, email, phone, location, socials, availability, nav | `src/content/site.ts` |
| Projects and case studies | `src/content/projects.ts` (screenshots go in `public/images/projects/<slug>/`) |
| About: bio, photo, how I work | `src/content/about.ts` |
| Languages I speak | `src/content/languages.ts` |
| Journey: timeline and education | `src/content/experience.ts` |
| Stack: tools, logos, layers | `src/content/tech.ts` and `src/content/skills.ts` |
| Lab: which GitHub repos show | `labRepos` in `src/content/site.ts` |
| Résumé page and CV PDF | `src/content/cv.ts`, then `npm run cv` |
| Buttons, labels, headings, page titles | `messages/en.json` and `messages/km.json` (same keys in both) |
