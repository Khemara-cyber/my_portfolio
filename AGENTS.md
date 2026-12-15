# Portfolio: how the code is laid out

- `src/app/`: routes only. A page exports its metadata and renders one component from `src/features/`.
- `src/features/<area>/`: page bodies and sections (home, work, case-study, stack, about, journey, lab, contact, resume, not-found).
- `src/components/`: shared `ui/`, `layout/` (header, footer, menus), `motion/` (reveals), `providers/` (Lenis).
- `src/content/`: all site text and data as `{ en, km }`. UI labels live in `messages/en.json` and `km.json`; keep their keys in sync.
- `src/lib/`: helpers (motion tokens, GSAP setup, SEO, theme). `src/i18n/`: next-intl setup. `src/proxy.ts`: locale redirect.

Rules:
- kebab-case file names, PascalCase components, one exported component per file, no barrel files.
- Import with `@/` (maps to `src/`). Exception: `src/content/site.ts` uses relative imports because `next.config.ts` loads it.
- Colours come from the tokens in `src/app/globals.css`, never raw hex in components.
- `"use client"` only where a component needs the browser. Secrets stay in server code and `.env.local`.
- External fetches get a 5-second timeout and a fallback.
- Don't change copy or the Khmer spelling of the name; don't invent facts.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
