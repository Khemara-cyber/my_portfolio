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
      "Interfaces in React and Next.js, typed with TypeScript.",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "Angular"],
  },
  {
    title: "Backend",
    description:
      "APIs, auth and data models with Drizzle and PostgreSQL.",
    items: ["Route Handlers & Server Actions", "Drizzle ORM", "PostgreSQL (Neon)", "NextAuth v5 / OAuth", "REST APIs"],
  },
  {
    title: "Tools",
    description:
      "Git workflows, deploys on Vercel, media through Cloudinary.",
    items: ["Git & GitHub", "Vercel", "Cloudinary"],
    also: { label: "Also worked with", items: ["Flutter", "Dart"] },
  },
];

/** Marquee rows (logo + name), moving in opposite directions. */
export type TechChip = { name: string; icon?: string };
export const techMarquee: [TechChip[], TechChip[]] = [
  [
    { name: "Next.js", icon: "nextjs" },
    { name: "React", icon: "react" },
    { name: "TypeScript", icon: "typescript" },
    { name: "Tailwind CSS", icon: "tailwind" },
    { name: "Angular", icon: "angular" },
    { name: "Flutter", icon: "flutter" },
  ],
  [
    { name: "PostgreSQL", icon: "postgresql" },
    { name: "Neon", icon: "neon" },
    { name: "Drizzle ORM", icon: "drizzle" },
    { name: "NextAuth" },
    { name: "Cloudinary", icon: "cloudinary" },
    { name: "Vercel", icon: "vercel" },
    { name: "Git", icon: "git" },
    { name: "Dart", icon: "dart" },
  ],
];

export type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

/** Real, confirmed numbers only. [TODO: add more once you can verify them] */
export const stats: Stat[] = [
  { value: 3, label: "Full projects" },
  { value: 90, prefix: "~", label: "API files" },
  { value: 4, label: "Team of 4 on ESAME" },
];
