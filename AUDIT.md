# Pre-launch audit: Srun Chankhemara portfolio

**Method**
- Production build (`next build` + `next start` on :3100), driven by headless Brave over the DevTools protocol (Playwright isn't installed; same engine).
- **Screenshots:** 8 routes × 7 widths (360, 390, 768, 1024, 1280, 1440, 1920) × 2 themes = 112 runs. Each page was scrolled top to bottom, with geometry checks at every step (overflow, overlapping text, text at the edge, h1 count, console errors).
- **axe-core 4.14** (WCAG 2.2 AA + best practice): 8 routes × 2 themes × 2 widths.
- **Lighthouse 12**: mobile and desktop on every route.
- **Scripted behaviour tests:** preloader, keyboard walk, skip link, page transitions, ScrollTrigger leaks, resize, theme, carousel, copy email, form, link crawl, touch emulation, mobile menu.
- **Reduced motion:** tested with `--force-prefers-reduced-motion` in Phase 7.

---

## 1. Summary

| Design | Animation | Responsive | Accessibility | Performance | Code quality | Recruiter impact |
|---|---|---|---|---|---|---|
| 7 | 7 | 8.5 | 7 | 9 | 8.5 | **3** |

The build is technically sound:
- no horizontal overflow at any width in either theme
- CLS 0 on every page
- desktop Lighthouse 100 across the board, mobile 92–97 / 100 / 100 / 100
- no console errors and no ScrollTrigger leaks after repeated navigation
- reduced motion works

The design reads as editorial and hand-made, not template-like.

Three things stand between this site and going live:
1. **It isn't finished as content.** A recruiter sees `[TODO: internship / full-time / freelance]` in the hero within 5 seconds. Every project shows wireframes instead of screenshots. The featured project has no role. Every case study is missing its Problem and Result. The contact email is `todo@example.com`, and the form's fallback sends there, so nobody can actually contact you.
2. **One required scene was never built:** the brief's auto-playing carousel.
3. **The contact section hides most of its content from keyboard and screen-reader users** until the zoom-out scene has played. That is the site's main call to action.

The first item is yours to provide. The other two are code fixes.

---

## 2. Issues (most severe first)

| # | Severity | Area | Problem | Evidence | Fix |
|---|---|---|---|---|---|
| 1 | Critical | Recruiter / content | `[TODO …]` text is visible on every page, including the hero "Status" cell, footer, About facts and all 3 case-study headers | light-1280-home-00 (hero status); light-1440-work_nexhire-00 (Role / Team / Year / Duration all TODO) | Provide the facts (TODO.md). In code, hide empty fields instead of printing TODO in production |
| 2 | Critical | Contact | Email is `todo@example.com`. The form isn't connected, and its mailto fallback addresses `todo@example.com`. The CV is a placeholder PDF | data/site.ts:71, :81–84; link crawl found `mailto:todo@example.com` | Provide the real email and CV; set up delivery in lib/contact.ts |
| 3 | High | Brief, scene 8 | Carousel has no autoplay, no 5s timer and no pause on hover/focus. Swipe, buttons, progress line and arrow keys (native scroll) do work | 6.5s idle: scrollLeft 0 → 0. ArrowRight on a focused slide: 0 → 917 | Add a 5s autoplay with a progress fill, pausing on hover, focus-within and hidden tab, and off under reduced motion |
| 4 | High | A11y | The zoom-out scene sets `autoAlpha: 0` (visibility: hidden) on everything except "build" until it scrubs past 75%. Status, email, Copy, Get in touch, Résumé and GitHub are unfocusable and hidden from screen readers until scrolled to. The heading's accessible name is just "build" | ZoomOutScene.tsx:69, :78. AX tree name `#contact-cta-title` = "build"; all 4 controls `visibility:hidden` at load | Animate `opacity` only (not autoAlpha), or reveal everything once the scene is in view |
| 5 | High | Recruiter | No real screenshots. All covers and galleries are wireframes, and NexHire's 3 gallery images are one identical wireframe | /work/nexhire at 360px, Screens section | Provide screenshots. Until then give each placeholder a distinct layout |
| 6 | High | Recruiter | The problem → approach → result story can't be read: Problem, Result and What I learned are TODO on all 3 projects; role/team/year are TODO on NexHire (the featured project) and KhmerCraft | data/projects.ts:54–57, 75, 80, 90, 117, 122, 129, 136–139, 156–165 | Provide the facts. Consider leading each case study with a one-line "My role / Outcome" block |
| 7 | Medium | A11y | Light-theme focus ring #FF5B1F on #F2EEE6 is **2.68:1**, below the 3:1 non-text minimum (WCAG 1.4.11) | globals.css `:focus-visible` uses `--accent` | Use `--accent-ink` for the outline in the light theme |
| 8 | Medium | A11y | Form field underlines use `--line`, **1.33:1** against the background, so the field boundaries are nearly invisible | ContactForm.tsx:20 | Use `--muted` for idle borders (5.3:1) |
| 9 | Medium | A11y | Timeline kind labels (EDUCATION / PROJECT) use `text-muted/70`: **3.22:1** dark, **2.92:1** light. axe: serious | Experience.tsx:49 | Use full `--muted` |
| 10 | Medium | Brief | /about is missing "how I work (values)", and the photo "subtle reveal effect" only exists once a photo is set | app/about/page.tsx | Add a values section (needs your words); add a reveal (clip-path) to the portrait |
| 11 | Medium | /work filters | "Web" returns the same 3 as "All". "Solo 00" is offered while it can only be empty (team sizes are TODO) | /work at 360px: `ALL 03 · WEB 03 · TEAM 01 · SOLO 00` | Hide a filter that matches everything or nothing, or disable it with a reason |
| 12 | Medium | Content model | About 36 pieces of copy live in components: section headings ("Selected *work*", "Let's *talk*.", "Education & experience"), intros, the 404 text, form legend and helpers | grep `>[A-Z(][^<]{12,}` in app/ and components/ | Move page copy to `data/pages.ts` |
| 13 | Medium | Design system | Spacing off the 8pt scale: 40px (mt-10 ×7, gap-10 ×4, py-10 ×4), 56px (py-14, mt-14), 80px (py-20), 112px (py-28), 6px (gap-1.5 ×9). The 10px label size (`text-[0.625rem]` ×6) is below the 12px Label token. 13 one-off `text-[clamp…]` sizes | grep results | Snap to 32/48/64/96/128; make the 10px index numerals a token or use 12px |
| 14 | Medium | Mobile layout | Long empty stretches at 360–390px: after "All work" (~250px), and between Numbers and the zoom-out (~400px). Mobile reads as stacked desktop with desktop padding | dark-360-home-06, -10, -11 | Smaller `section-y` below md; give mobile Numbers/CTA their own tighter composition |
| 15 | Medium | Fitts | Timeline links (NexHire, KhmerCraft, "Backend developer, ESAME") are 29px tall, below the 44px the brief asks for (they pass WCAG's 24px) | keyboard walk: 111×29, 152×29, 325×29 | Add `min-h-11` / padding |
| 16 | Low | Brief | Light `--accent-ink` is #B0380A; the agreed value was **#B83A0A**. Both pass: #B0380A 5.31 / 4.81, #B83A0A 4.98 / 4.50 on bg / surface | globals.css:33 | Use #B83A0A, or approve the darker value |
| 17 | Low | Motion | Hero characters animate for 1.2s plus stagger plus up to 750ms delay. On a first visit the hero settles about 4s after load (1.5s preloader + ~2.5s reveal) | globals.css `.intro-char` 1.2s | Shorten to ~0.8–0.9s and trim the delays |
| 18 | Low | Copy | "Full-stack engineer" appears 3× in the hero (label, tagline, Role cell). The stat says "Full projects **shipped**", but no live links exist. The statement says "keep the Git history clean"; your fact was "handled Git workflow issues" | Hero, data/skills.ts:51, data/site.ts:58 | See section I for wording |
| 19 | Low | A11y | Decorative "404" numeral is flagged by axe at 1.8:1 (it is aria-hidden, so this is technically exempt) | not-found.tsx:21 | Render it as SVG to keep audits clean |
| 20 | Low | Case study | The Approach/Solution lead paragraph is set at H3 size (24px). At 360px that's 12–16 heavy lines | /work/nexhire at 360px | Use the 20px "lead" size on mobile |
| 21 | Low | SEO | Unknown case-study slugs (`/work/nope`) return 200 with noindex; other unknown URLs return a proper 404 | curl | Known Next.js streaming behaviour; acceptable |
| 22 | Low | Performance | Mobile Lighthouse LCP ~3.2s (simulated slow 4G), performance 92–97; real LCP <100ms | Lighthouse | Optional: preload only the display font |
| 23 | Low | Composition | In the horizontal Selected Work section, the intro panel is bottom-aligned while project panels are centred, so the baselines don't line up | light-1280-home-05 | Align on a shared baseline |

---

## 3. Checklist

### A. Completeness
| Item | Result | Evidence |
|---|---|---|
| All pages exist and work | **PASS** | /, /work, 3 case studies, /about, /contact return 200; /nope returns 404 with the custom page |
| Home sections in order | **PASS** | hero → statement → zoom-in → selected work → capabilities → marquee → experience → numbers → contact CTA → footer (heading outline) |
| All 14 scenes exist and work | **PARTIAL** | 13/14. Scene 8 carousel lacks autoplay and pause (#3) |
| All content from /data | **PARTIAL** | Facts are in /data; page headings and microcopy are in components (#12) |
| [TODO] list | see section 4 | |
| No NestStay / GameArena / lorem / fake data | **PASS** | 0 grep hits (code, data, metadata); stats are only the two you confirmed |
| Links, images, CV, copy-email, socials | **PARTIAL** | Crawl: 0 broken internal links, 0 failed requests; CV PDF 200; copy-email toast "Email copied to clipboard" announced; external links have `target=_blank rel="noopener noreferrer"`. **But** the email is a placeholder and only GitHub is linked (#2) |

### B. Visual design & design laws
| Item | Result | Evidence |
|---|---|---|
| Tokens everywhere, no random hex | **PASS** | Hex only in the OG image / apple-icon generators, which can't read CSS variables |
| 8pt spacing, 12-col grid | **PARTIAL** | Grid is consistent; off-scale spacing values (#13) |
| One focus per section, type contrast | **PASS** | Display XL / H1 / H2 / label hierarchy holds at every width |
| Gestalt grouping and alignment | **PASS** with one exception (#23) | |
| ≤5 nav items, one CTA per section, 44px targets | **PARTIAL** | 3 nav items + Résumé; timeline links 29px tall (#15) |
| Radius 0–2px, no shadows, one icon style | **PASS** | `rounded-full` only on dots, badge and cursor (circles by design); 0 shadows; lucide at stroke 1.25 throughout |
| Only 3 font families, body ≤65ch, no orphans | **PASS** | `text-wrap: balance` on headings, `pretty` on paragraphs |
| Avoid list: AI/template look | **PASS** | No gradients, glass, emoji, card rows or skill bars; reveals vary (char rise, line, fade, scrub, zoom). Only template-ish note: the case-study meta grid of 4 bordered cells, which becomes generic when every cell says TODO |
| Khmer ornament | **PASS** | Used only in the preloader, dividers, footer, 404 and portrait placeholder; thin, consistent stroke |

### C. Layout & responsive
| Item | Result | Evidence |
|---|---|---|
| No overlapping elements | **PASS** | Geometry flags were checked in the screenshots: all false positives (statement uses an aria-hidden highlight copy per word; display-type line boxes; carousel slides off-screen by design) |
| No horizontal scrollbar | **PASS** | `scrollWidth == innerWidth` on all 112 runs |
| Text never touches edges, wrapping | **PASS** | Only carousel slides and the clipped "build" scene reach the edge, both intended |
| Pinned sections: no overlap, jump or flicker | **PASS** | Pin spacer = track overflow + viewport (4039 = 4039 at 1440) |
| Mobile designed, menu works | **PARTIAL** | Menu: opens as a modal dialog, focus moves to Close, `html{overflow:hidden}`, Esc closes and returns focus to Menu, link click navigates and closes. Mobile pacing (#14) |
| CLS < 0.1, aspect ratios | **PASS** | CLS 0.000 on all pages, mobile and desktop |
| z-index scale only | **PASS** | Only `z-(--z-*)` tokens. The skip link uses `--z-cursor` (90), a defensible choice |

### D. Themes
| Item | Result | Evidence |
|---|---|---|
| Every page correct in both themes | **PASS** | 56 runs per theme reviewed via contact sheets |
| No wrong-theme flash | **PASS** | Inline head script sets `data-theme` before paint; theme matched on all 112 runs |
| Remembered, keyboard accessible | **PASS** | Focus + Space toggles and stores to localStorage; persists after reload |
| WCAG AA contrast | **PARTIAL** | See ratios below; failures are #7, #8, #9 |

**Measured ratios (dark / light):**

| Pair | Dark | Light |
|---|---|---|
| text on bg | 15.83 | 16.21 |
| text on surface | 14.72 | 14.66 |
| muted on bg | 5.41 | 5.32 |
| muted on surface | 5.03 | 4.81 |
| accent-ink on bg | 6.23 | 5.31 |
| accent-ink on surface | 5.79 | 4.81 |
| ink on accent button | 6.23 | 6.23 |
| focus ring vs bg | 6.23 | **2.68 ✗** |
| field border vs bg | **1.34 ✗** | **1.33 ✗** |
| muted/70 labels | **3.22 ✗** | **2.92 ✗** |

### E. Animation
| Item | Result | Evidence |
|---|---|---|
| Only transform/opacity | **PASS** | No width/height/top/left animation found |
| Easing and durations match tokens | **PARTIAL** | One easing set used everywhere; hero intro runs long (#17) |
| Zoom-in, zoom-out, 3D rotate, horizontal, scroll highlight, parallax, marquee, badge, cursor, magnetic, count-up | **PASS** | Verified in earlier phases and in these screenshots |
| Carousel | **FAIL** | #3 |
| Page transitions | **PASS** | Surface-colour overlay (no white); scroll resets to 0 on /about; Back restores y = 2500 |
| Preloader | **PASS** | Shows on the first visit; done at 1591ms from navigation start (~1.5s budget); second load skips; Esc skips in 578ms |
| No leaked triggers | **PASS** | 3 pin spacers before and after 5 home ↔ /work round trips; Lenis instance stable |
| Resize recalculates | **PASS** | 1440 → 1200×800: pin 4039 → 3416 (= needed); <1024: horizontal pin removed |
| Reduced motion | **PASS** | No preloader, Lenis or pins; static marquee; fades only (Phase 7) |
| Cursor hidden on touch | **PASS** | Touch emulation: no cursor element, no Lenis, no pins |

### F. Accessibility
| Item | Result | Evidence |
|---|---|---|
| One h1, heading order | **PASS** | One h1 on all 112 runs; no skipped levels |
| Keyboard, focus ring, skip link, no traps | **PARTIAL** | 90 tab stops on home, all with a visible ring; skip link is the first stop and moves focus to `main#content`; Tab reaches the end, so no trap. **But** the contact CTA can't be reached until it's scrolled into view (#4) |
| Alt text and decorative hiding | **PASS** | Placeholders carry alt text; ornaments and decoration are aria-hidden |
| Form labels, errors, success | **PASS** | Empty submit: all 3 fields `aria-invalid` with errors linked by `aria-describedby`, focus moves to the first error; success uses `role=status` |
| Icon-only buttons labelled | **PASS** | |
| axe: 0 serious/critical | **FAIL** | Serious: `color-contrast` on home ×4 (#9) and 404 ×1 (#19, exempt). All other routes 0 |

### G. Performance & SEO

**Lighthouse (Performance / Accessibility / Best practices / SEO):**

| Page | Mobile | Desktop |
|---|---|---|
| / | 93 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| /work | 93 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| /work/nexhire | 97 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| /work/esame | 93 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| /work/khmercraft | 93 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| /about | 93 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| /contact | 93 / 100 / 100 / 100 | 100 / 100 / 100 / 100 |
| 404 | n/a: Lighthouse refuses to score a page that returns 404, which is the correct status | |

**Web vitals:**
- **LCP:** mobile ~3.2s (simulated), desktop 0.56–0.70s. The preloader does not delay LCP: the hero text is painted under it.
- **CLS:** 0.000 everywhere.
- **INP:** not measurable in lab mode. TBT 0–6ms is the proxy.

| Item | Result | Evidence |
|---|---|---|
| GSAP dynamic import | **PASS** | `import("@/lib/gsap")` in useScrollScene and SmoothScroll; Lenis is dynamic too |
| Largest JS chunks (gzip) | — | 70K (React/Next runtime), 45K (zod, contact form), 43K (GSAP + ScrollTrigger, lazy), 38K, 38K |
| Metadata, OG, Twitter, sitemap, robots, JSON-LD, icons, titles | **PASS** | Every route has title, description, canonical, og:image and twitter:image; Person JSON-LD on home, CreativeWork on case studies; sitemap/robots 200; icon.svg and apple-icon 200 |

### H. Code quality
| Item | Result |
|---|---|
| build / tsc / lint | **PASS**: 0 errors, 0 warnings |
| No console errors or hydration warnings | **PASS**: 0 across 112 runs; the only log is the intended 404 on /nope |
| No `any`, unused files/deps or debug code | **PASS** |
| Folder structure, small components | **PASS**: largest file ContactForm.tsx at 286 lines |
| README | **PASS** |
| Contact stub in lib/contact.ts | **PASS** |

### I. Recruiter test
| Question | Result | Detail |
|---|---|---|
| Who, what, open to work in 5s? | **PARTIAL** | Name and role are instantly clear and striking. "Open to work" is in the badge, but the Status cell says `[TODO: internship / full-time / freelance]` |
| Best project, role, CV, contact in <3 clicks? | **PARTIAL** | Project is 1 click, CV is 1 click (nav Résumé), contact is 1 click. **Role on the best project: TODO.** CV and email are placeholders |
| Case study problem → approach → result and MY role? | **FAIL** | Only ESAME states a role; no project has a Problem or Result |
| Vague, long or buzzword text? | — | See wording suggestions below |
| One thing they'd remember | — | The editorial hero (giant serif name, live Phnom Penh clock and coordinates), plus the Khmer line ornament as a quiet signature |
| One thing that makes them close the tab | — | Seeing `[TODO]` in the hero and wireframes where every product screenshot should be. It reads as unfinished, and "unfinished" is the opposite of what a portfolio must prove |

**Wording suggestions:**
- **Hero label:** replace "(01) — Full-stack engineer" with "(01) — Software Engineering · KIT", so the role isn't said three times.
- **Stat:** "Full projects shipped" → "Full projects built" (nothing is linked live yet).
- **Statement:** "keep the Git history clean" → "sorted out the team's Git workflow and merge conflicts" (your actual words).
- **Carousel intro:** "03 full projects: a job platform…" is good. Keep it.

---

## 4. Remaining [TODO] placeholders: what you need to provide

Full checklist with file locations: **TODO.md**. In short:

1. **Domain** (data/site.ts `url`)
2. **Email** (data/site.ts `email`)
3. **CV PDF** (`public/cv/khemara-cv.pdf`, then `isPlaceholder: false`)
4. **Availability:** open to / start date / remote / reply time
5. **LinkedIn and Telegram URLs**
6. **NexHire:** role, team size, year, duration, live + GitHub links, problem, result, learned, 4 screenshots
7. **ESAME:** duration, live + GitHub links, problem, result, learned, 3 screenshots
8. **KhmerCraft:** role, team size, year, duration, live + GitHub links, problem, solution, result, learned, 3 screenshots
9. **KIT:** start year, expected graduation, current year, one line on your focus, GPA (optional)
10. **Timeline:** year and solo/team for NexHire and KhmerCraft
11. **About:** portrait (4:5), third bio paragraph, other languages, interests (optional), **values / how you work (new, #10)**
12. **Contact backend**, then `CONTACT_DELIVERY=on`
13. **Confirm or reword:** home statement and the drafted overview/approach/solution copy

---

## 5. Top 5 improvements: from "good" to award-level

1. **Real imagery, art-directed.** Not full-screen captures only: cropped UI details (a message thread, an exam timer, a product card) at large scale inside the browser frames, with one consistent treatment. This is the biggest single upgrade available.
2. **Case studies that lead with outcome.** Open each with a 3-line block (role · team · result) and one big number or quote, then the story. Recruiters skim; the current page buries the role under the header.
3. **A signature moment built on the Khmer ornament.** Let the line ornament draw itself between chapters as you scroll the case studies and footer. It ties the preloader to the rest of the site, so the identity isn't only in the first 1.5 seconds.
4. **A mobile composition of its own.** Tighter vertical rhythm, the numbers set side by side as large type, and the zoom-out replaced by a cropped, oversized "build" that is already in place. Today mobile is the desktop design with less width.
5. **Finish the interaction system.** Carousel autoplay with a visible 5s progress fill (#3). Distinct, non-identical placeholders. A portrait reveal. Contact CTA content that is never hidden from assistive technology (#4).
