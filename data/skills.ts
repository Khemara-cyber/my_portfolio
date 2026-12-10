/**
 * What I work with. No percentages, no "levels": the tools and what I
 * use them for, in plain words.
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
    description: "Interfaces in React and Next.js, typed with TypeScript and styled with Tailwind CSS.",
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "Angular"],
  },
  {
    title: "Backend",
    description: "APIs, sign-in and database schemas, including role-based access for apps with several kinds of user.",
    items: ["Route Handlers & Server Actions", "Drizzle ORM", "PostgreSQL (Neon)", "NextAuth v5 / OAuth", "REST APIs"],
  },
  {
    title: "Tools",
    description: "Working in a team with Git, deploying on Vercel, handling uploads with Cloudinary.",
    items: ["Git & GitHub", "Vercel", "Cloudinary"],
    also: { label: "Also worked with", items: ["Flutter", "Dart"] },
  },
];
