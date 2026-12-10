/**
 * Capabilities and tech. No percentages, no "levels": what I use and for what.
 */

export type Capability = {
  title: string;
  description: string;
  items: string[];
  /** Secondary list, e.g. "also worked with" */
  also?: { label: string; items: string[] };
};

export const capabilities: Capability[] = [
  {
    title: "Frontend",
    description:
      "Interfaces in React and Next.js with TypeScript, styled with Tailwind CSS. Server Components by default, client code only where it earns its place.",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "Angular"],
  },
  {
    title: "Backend",
    description:
      "APIs, auth and data models behind the interface: typed schemas with Drizzle, PostgreSQL on Neon, and role-based access for multi-role apps.",
    items: ["Route Handlers & Server Actions", "Drizzle ORM", "PostgreSQL (Neon)", "NextAuth v5 / OAuth", "REST APIs"],
  },
  {
    title: "Tools",
    description:
      "Shipping and working with a team: Git workflows and merges, deploys on Vercel, media through Cloudinary.",
    items: ["Git & GitHub", "Vercel", "Cloudinary"],
    also: { label: "Also worked with", items: ["Flutter", "Dart"] },
  },
];

/** Marquee rows — scroll in opposite directions. */
export const techMarquee: [string[], string[]] = [
  ["Next.js", "React", "TypeScript", "Tailwind CSS", "Angular", "Flutter"],
  ["PostgreSQL", "Neon", "Drizzle ORM", "NextAuth", "Cloudinary", "Vercel", "Git", "Dart"],
];

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

/** Real, confirmed numbers only. [TODO: add more once you can verify them] */
export const stats: Stat[] = [
  { value: 3, label: "Full projects shipped" },
  { value: 90, prefix: "~", label: "API files written for ESAME" },
];
