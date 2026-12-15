/**
 * Every tool I use: one place for its logo, its layer and one sentence on
 * what I use it for. Logos come from `simple-icons` (CC0), imported one by
 * one so only these ship. A tool with no logo there (Auth.js / NextAuth)
 * gets a plain text monogram, never a drawn logo.
 *
 * The sentences are taken from what's already on the site (project data,
 * layer copy, CV); nothing is claimed here that isn't said elsewhere.
 * "Used in" is worked out from each project's `stack`, never typed by hand.
 */
import {
  siAngular,
  siCloudinary,
  siDart,
  siDrizzle,
  siFlutter,
  siGit,
  siGithub,
  siNeon,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siReact,
  siTailwindcss,
  siTypescript,
  siVercel,
  type SimpleIcon,
} from "simple-icons";
import { localize, type L, type Locale } from "@/lib/l10n";
import { getProjects } from "@/content/projects";

export type LayerKey = "interface" | "server" | "data" | "ship";

export type TechKey =
  | "nextjs"
  | "react"
  | "typescript"
  | "tailwind"
  | "angular"
  | "node"
  | "authjs"
  | "postgresql"
  | "neon"
  | "drizzle"
  | "cloudinary"
  | "git"
  | "github"
  | "vercel"
  | "flutter"
  | "dart";

type TechData = {
  key: TechKey;
  name: string;
  /** null: no logo in simple-icons, a text monogram is shown instead */
  icon: SimpleIcon | null;
  monogram?: string;
  layer: LayerKey | "also";
  use: L | null;
  /** Concepts without a logo, shown as small chips inside this card */
  concepts?: string[];
  /** Matches entries in a project's `stack` (lowercase substring) */
  match: string[];
  /** A project built on this tool is also built on these (Next.js is React and runs on Node.js) */
  implies?: TechKey[];
};

const data: TechData[] = [
  {
    key: "nextjs",
    name: "Next.js",
    icon: siNextdotjs,
    layer: "interface",
    use: {
      en: "The App Router: server-rendered pages, with route handlers and server actions behind them.",
      km: "App Router៖ ទំព័រដែលបង្កើតនៅលើម៉ាស៊ីនមេ ជាមួយ Route Handlers និង Server Actions នៅពីក្រោយ។",
    },
    concepts: ["Route Handlers", "Server Actions"],
    match: ["next.js"],
    implies: ["react", "node"],
  },
  {
    key: "react",
    name: "React",
    icon: siReact,
    layer: "interface",
    use: { en: "Typed components for every screen.", km: "Component ដែលមានប្រភេទច្បាស់ សម្រាប់គ្រប់អេក្រង់។" },
    match: ["react"],
  },
  {
    key: "typescript",
    name: "TypeScript",
    icon: siTypescript,
    layer: "interface",
    use: { en: "Types from the database to the screen, so the pieces fit.", km: "ប្រភេទទិន្នន័យពីមូលដ្ឋានទិន្នន័យរហូតដល់អេក្រង់ ដើម្បីឱ្យគ្រប់ផ្នែកស៊ីគ្នា។" },
    match: ["typescript"],
  },
  {
    key: "tailwind",
    name: "Tailwind CSS",
    icon: siTailwindcss,
    layer: "interface",
    use: { en: "Layouts that hold up on any screen.", km: "ប្លង់ដែលល្អលើគ្រប់អេក្រង់។" },
    match: ["tailwind"],
  },
  {
    key: "angular",
    name: "Angular",
    icon: siAngular,
    layer: "interface",
    use: {
      en: "Multi-page client-side routing and shared components, on KhmerCraft.",
      km: "client-side routing ច្រើនទំព័រ និង Component រួមគ្នា ក្នុង KhmerCraft។",
    },
    match: ["angular"],
  },
  {
    key: "node",
    name: "Node.js",
    icon: siNodedotjs,
    layer: "server",
    use: { en: "The runtime under my route handlers and REST APIs.", km: "Runtime នៅពីក្រោម Route Handlers និង REST API របស់ខ្ញុំ។" },
    concepts: ["REST APIs"],
    match: ["node"],
  },
  {
    key: "authjs",
    name: "Auth.js (NextAuth)",
    icon: null,
    monogram: "Auth",
    layer: "server",
    use: {
      en: "Sign-in with Google OAuth, email verification and password reset.",
      km: "ការចូលប្រើដោយ Google OAuth ការផ្ទៀងផ្ទាត់អ៊ីមែល និងការកំណត់ពាក្យសម្ងាត់ឡើងវិញ។",
    },
    match: ["nextauth", "auth.js"],
  },
  {
    key: "postgresql",
    name: "PostgreSQL",
    icon: siPostgresql,
    layer: "data",
    use: { en: "Where the schema starts: I design it first.", km: "កន្លែងដែល Schema ចាប់ផ្តើម៖ ខ្ញុំរចនាវាមុនគេ។" },
    match: ["postgresql"],
  },
  {
    key: "neon",
    name: "Neon",
    icon: siNeon,
    layer: "data",
    use: { en: "Hosted PostgreSQL, on ESAME.", km: "PostgreSQL លើ Cloud ក្នុង ESAME។" },
    match: ["neon"],
  },
  {
    key: "drizzle",
    name: "Drizzle ORM",
    icon: siDrizzle,
    layer: "data",
    use: { en: "The schema and queries, typed, on top of PostgreSQL.", km: "Schema និង Query ដែលមានប្រភេទច្បាស់ លើ PostgreSQL។" },
    match: ["drizzle"],
  },
  {
    key: "cloudinary",
    name: "Cloudinary",
    icon: siCloudinary,
    layer: "data",
    use: { en: "Images and file uploads.", km: "រូបភាព និងការបង្ហោះឯកសារ។" },
    match: ["cloudinary"],
  },
  {
    key: "git",
    name: "Git",
    icon: siGit,
    layer: "ship",
    use: {
      en: "A workflow a whole team can merge on without blocking each other.",
      km: "លំហូរការងារដែលក្រុមទាំងមូលអាច Merge កូដដោយមិនរាំងស្ទះគ្នា។",
    },
    match: ["git"],
  },
  {
    key: "github",
    name: "GitHub",
    icon: siGithub,
    layer: "ship",
    use: { en: "Where my code lives, public projects included.", km: "កន្លែងរក្សាកូដរបស់ខ្ញុំ រួមទាំងគម្រោងសាធារណៈ។" },
    match: ["github"],
  },
  {
    key: "vercel",
    name: "Vercel",
    icon: siVercel,
    layer: "ship",
    use: { en: "Deploys.", km: "ការដាក់ឱ្យប្រើ។" },
    match: ["vercel"],
  },
  { key: "flutter", name: "Flutter", icon: siFlutter, layer: "also", use: null, match: ["flutter"] },
  { key: "dart", name: "Dart", icon: siDart, layer: "also", use: null, match: ["dart"] },
];

/** Projects where Git was the team's workflow (from the ESAME role and CV) */
const extraUses: Partial<Record<TechKey, string[]>> = { git: ["esame"] };

export const LAYERS: LayerKey[] = ["interface", "server", "data", "ship"];

export type ProjectRef = { slug: string; name: string };

/** Which projects use each tool, from the projects' own `stack` lists. */
function usedIn(locale: Locale): Record<TechKey, ProjectRef[]> {
  const out = Object.fromEntries(data.map((t) => [t.key, [] as ProjectRef[]])) as Record<TechKey, ProjectRef[]>;
  const add = (key: TechKey, p: ProjectRef) => {
    if (!out[key].some((x) => x.slug === p.slug)) out[key].push(p);
  };
  for (const p of getProjects(locale)) {
    const ref = { slug: p.slug, name: p.name };
    const stack = p.stack.map((s) => s.toLowerCase());
    for (const t of data) {
      if (!t.match.some((m) => stack.some((s) => s.includes(m)))) continue;
      add(t.key, ref);
      for (const k of t.implies ?? []) add(k, ref);
    }
    for (const [k, slugs] of Object.entries(extraUses)) if (slugs?.includes(p.slug)) add(k as TechKey, ref);
  }
  return out;
}

export type Tech = {
  key: TechKey;
  name: string;
  /** SVG path on a 24×24 box, or null for a monogram */
  path: string | null;
  hex: string | null;
  monogram?: string;
  layer: LayerKey | "also";
  use: string | null;
  concepts?: string[];
  usedIn: ProjectRef[];
};

/** Every tool, in one language, with the projects it's used in. */
export function getTech(locale: Locale): Tech[] {
  const uses = usedIn(locale);
  return data.map(({ key, name, icon, monogram, layer, use, concepts }) => ({
    key,
    name,
    monogram,
    layer,
    concepts,
    use: use ? localize(use, locale) : null,
    path: icon?.path ?? null,
    hex: icon ? `#${icon.hex}` : null,
    usedIn: uses[key],
  }));
}

export const techByKey = (locale: Locale) => Object.fromEntries(getTech(locale).map((t) => [t.key, t])) as Record<TechKey, Tech>;

/** Finds the tool behind a free-text stack entry ("Angular 18", "Neon PostgreSQL" → Neon). */
export function techFor(label: string, locale: Locale): Tech | undefined {
  const l = label.toLowerCase();
  // Most specific first: "Neon PostgreSQL" is Neon, not PostgreSQL
  const hit = (l.includes("neon") ? data.find((t) => t.key === "neon") : undefined) ?? data.find((t) => t.match.some((m) => l.includes(m)));
  return hit ? getTech(locale).find((t) => t.key === hit.key) : undefined;
}
