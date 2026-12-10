# TODO — what the site still needs from you

Everything below shows on the site today as a visible `[TODO: …]` note or a
blueprint placeholder. Nothing was invented to fill these gaps. Edit the
file named in each item; no component changes are needed.

Find any leftovers with: `grep -rn "TODO" data lib app`

## 1. Before you share the link (blocking)

- [ ] **Domain** — `data/site.ts` → `url`. Used for canonical URLs, the sitemap, social images and structured data. Currently `https://khemara.dev`, a placeholder.
- [ ] **Email** — `data/site.ts` → `email`. Currently `todo@example.com`, and it appears in the footer, the home contact section and the Contact page.
- [ ] **CV** — replace `public/cv/khemara-cv.pdf` (a placeholder PDF), then set `site.cv.isPlaceholder = false`.
- [ ] **Availability** — `data/site.ts` → `availability`: what you're open to (internship / full-time / freelance), start date, remote / hybrid / on-site, usual reply time. Shown in the hero, footer and Contact page.
- [ ] **Contact form delivery** — `lib/contact.ts` is a stub. Connect an email API, or insert into a `messages` table (Drizzle + Neon/Supabase), then set the env var `CONTACT_DELIVERY=on`. Until then the form opens the visitor's email app with their message filled in, and says so up front.

## 2. Projects — `data/projects.ts`

| | NexHire | ESAME | KhmerCraft |
| --- | --- | --- | --- |
| Role | [ ] | ✓ Backend developer | [ ] |
| Team size (needed for the Team/Solo filters) | [ ] | ✓ 4 | [ ] |
| Year | [ ] | ✓ 2026 | [ ] |
| Duration | [ ] | [ ] | [ ] |
| Live URL | [ ] | [ ] | [ ] |
| GitHub repo | [ ] | [ ] | [ ] |
| Problem | [ ] | [ ] | [ ] |
| Solution | ✓ drafted, please confirm | ✓ drafted, please confirm | [ ] |
| Result | [ ] | [ ] | [ ] |
| What I learned | [ ] | [ ] | [ ] |

Overview and Approach for all three were drafted only from the features you listed. Please confirm or reword them.

**Screenshots** (put them in `public/work/<slug>/`, set `src` on each media item; 16:10, at least 1600 px wide):
- [ ] NexHire: cover (employer dashboard), job seeker dashboard, messaging, admin panel
- [ ] ESAME: cover (exam screen), student join screen, teacher dashboard
- [ ] KhmerCraft: cover (home page), product page, store page

## 3. Timeline — `data/experience.ts`

- [ ] KIT start year, expected graduation, current year of study
- [ ] One line about your studies or focus at KIT
- [ ] Year and solo/team for the NexHire and KhmerCraft entries
- [ ] GPA (optional — leave `null` to hide it)
- [ ] Any work experience: add entries with `kind: "work"`

## 4. About — `data/about.ts`

- [x] Photo added (`public/images/khemara.png`, used on Home and About)
- [ ] Higher-resolution photo: the current one is 576×576 and looks soft on large screens. Ideally a 4:5 portrait of at least 1200×1500; then update `portrait` width/height
- [ ] "How I work": 3–4 short points in `principles` (shows a TODO until filled)
- [ ] Bio paragraph 3, in your own words
- [ ] Other languages and level, then set `languagesNote` to `null`
- [ ] Interests outside code (optional — stays hidden while `null`)

## 5. Smaller items

- [ ] **Home statement** — `data/site.ts` → `statement`. Drafted from your facts; confirm or reword.
- [ ] **LinkedIn and Telegram** — `data/site.ts` → `socials`. They're hidden until a URL is set.
- [ ] **More numbers** — `data/skills.ts` → `stats`. Only add figures you can verify.
- [ ] **Brand font on social images** (optional) — the generated share images use Geist. To use Instrument Serif, add its `.ttf` (OFL licence) to `assets/` and load it in `lib/og.tsx`.

## Known limits (no action needed)

- Unknown case-study URLs (e.g. `/work/nope`) render the 404 page with a `noindex` tag but HTTP status 200. That's how Next.js behaves when a page streams; search engines won't index them. Other unknown URLs return a real 404.
- Mobile Lighthouse LCP is about 3.2 s under its simulated slow-4G model (score 93). On a real load the largest text paints in under 100 ms; the simulation counts the preloaded fonts as blocking.
