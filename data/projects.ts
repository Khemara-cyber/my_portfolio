/**
 * Projects. Shape is designed to map 1:1 onto a future `projects` table
 * (Drizzle + Neon / Supabase) — components only ever see `Project`.
 *
 * Copy marked "[TODO: …]" is waiting for real facts. Overview/approach
 * text below is drafted ONLY from features you listed — confirm it.
 */

export type ProjectCategory = "web";

export type WireframeKind = "dashboard" | "exam" | "store";

export type Media = {
  src: string | null; // null = blueprint placeholder with a [TODO] label
  /** Which blueprint layout to draw while `src` is null */
  placeholder?: WireframeKind;
  alt: string;
  /** width / height, e.g. 16/10 for web, 9/19.5 for mobile */
  ratio: number;
  todo?: string;
};

export type Project = {
  slug: string;
  name: string;
  /** One line for lists and panels */
  summary: string;
  categories: ProjectCategory[];
  role: string;
  /** 1 = solo. null = not provided yet */
  teamSize: number | null;
  duration: string;
  year: string;
  stack: string[];
  links: { live: string | null; github: string | null };
  featured: boolean;
  cover: Media;
  gallery: Media[];
  overview: string;
  problem: string;
  /** "My role" chapter: what I did on the project */
  myRole: string;
  approach: string;
  solution: string;
  result: string;
  features: string[];
  learned: string;
};

export const projects: Project[] = [
  {
    slug: "nexhire",
    name: "NexHire",
    summary: "A full-stack job platform connecting employers and job seekers.",
    categories: ["web"],
    role: "[TODO: role]",
    teamSize: null, // [TODO: team size]
    duration: "[TODO: duration]",
    year: "[TODO: year]",
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "PostgreSQL", "NextAuth v5", "Cloudinary", "Vercel"],
    links: { live: null, github: null }, // [TODO: live + GitHub links]
    featured: true,
    cover: {
      src: null,
      alt: "NexHire employer dashboard",
      ratio: 16 / 10,
      placeholder: "dashboard",
      todo: "NexHire dashboard screenshot (16:10)",
    },
    gallery: [
      { src: null, alt: "NexHire job seeker dashboard", ratio: 16 / 10, todo: "Job seeker dashboard (16:10)" },
      { src: null, alt: "NexHire messaging view", ratio: 16 / 10, todo: "Messaging view (16:10)" },
      { src: null, alt: "NexHire admin panel", ratio: 16 / 10, todo: "Admin panel with live stats (16:10)" },
    ],
    overview:
      "NexHire is a job platform with separate dashboards for employers and job seekers, real-time messaging between three roles, subscription tiers and an admin panel with live statistics.",
    myRole: "[TODO: what you did on NexHire]",
    problem: "[TODO: the problem NexHire set out to solve, in your words]",
    approach:
      "Built on the Next.js App Router with TypeScript, Drizzle ORM and PostgreSQL. Authentication uses NextAuth v5 with Google OAuth, email verification and password reset; media uploads go through Cloudinary.",
    solution:
      "Role-based dashboards for employers and job seekers, a messaging system across three roles with edit, delete and archive, subscription tiers, and an admin panel showing live platform stats.",
    result: "[TODO: one honest result — users, feedback, grade or what it proved]",
    features: [
      "Employer and job seeker dashboards",
      "Real-time messaging across three roles (edit, delete, archive)",
      "Google OAuth with NextAuth v5",
      "Email verification and password reset",
      "Subscription tiers",
      "Cloudinary media uploads",
      "Admin panel with live stats",
    ],
    learned: "[TODO: what you learned building NexHire]",
  },
  {
    slug: "esame",
    name: "ESAME",
    summary: "An online exam platform for organizations, teachers and students.",
    categories: ["web"],
    role: "Backend developer",
    teamSize: 4,
    duration: "[TODO: duration]",
    year: "2026",
    stack: ["Next.js", "TypeScript", "Neon PostgreSQL", "Drizzle ORM", "Cloudinary", "Vercel"],
    links: { live: null, github: null }, // [TODO: live + GitHub links]
    featured: false,
    cover: {
      src: null,
      alt: "ESAME exam interface",
      ratio: 16 / 10,
      placeholder: "exam",
      todo: "ESAME exam screen (16:10)",
    },
    gallery: [
      { src: null, alt: "ESAME student join screen", ratio: 16 / 10, todo: "Student ID + exam code join (16:10)" },
      { src: null, alt: "ESAME teacher dashboard", ratio: 16 / 10, todo: "Teacher dashboard (16:10)" },
    ],
    overview:
      "ESAME is an online exam platform built as a four-person team project at KIT, with admin, organization, teacher and student roles. Students join an exam with their student ID and an exam code.",
    myRole: "Backend developer on a team of four. I built about 90 API files for the admin, organization, teacher and student modules, and handled the team\u2019s Git workflow.",
    problem: "[TODO: the problem ESAME set out to solve]",
    approach:
      "I owned the backend: about 90 API files covering the admin, organization, teacher and student modules, on Next.js with Neon PostgreSQL and Drizzle ORM. I also handled the team's Git workflow and merge conflicts.",
    solution:
      "A role-based exam system where each role gets its own API surface, and students enter exams with a student ID and exam code instead of a full account flow.",
    result: "[TODO: one honest result — grade, usage, feedback]",
    features: [
      "Admin, organization, teacher and student roles",
      "Exam access with student ID + exam code",
      "~90 backend API files across four modules",
      "Cloudinary media handling",
    ],
    learned: "[TODO: what you learned on ESAME — e.g. working in a team Git workflow]",
  },
  {
    slug: "khmercraft",
    name: "KhmerCraft",
    summary: "A marketplace for Cambodian artisans and their crafts.",
    categories: ["web"],
    role: "[TODO: role]",
    teamSize: null, // [TODO: team size]
    duration: "[TODO: duration]",
    year: "[TODO: year]",
    stack: ["Angular 18", "TypeScript"],
    links: { live: null, github: null }, // [TODO: live + GitHub links]
    featured: false,
    cover: {
      src: null,
      alt: "KhmerCraft marketplace home page",
      ratio: 16 / 10,
      placeholder: "store",
      todo: "KhmerCraft home page (16:10)",
    },
    gallery: [
      { src: null, alt: "KhmerCraft product page", ratio: 16 / 10, todo: "Product page (16:10)" },
      { src: null, alt: "KhmerCraft store page", ratio: 16 / 10, todo: "Store page (16:10)" },
    ],
    overview:
      "KhmerCraft is a marketplace for Cambodian artisans, built in Angular 18 with multi-page client-side routing and a reusable product, store and category system.",
    myRole: "[TODO: what you did on KhmerCraft]",
    problem: "[TODO: the problem KhmerCraft set out to solve]",
    approach:
      "Angular 18 with client-side routing across multiple pages, and shared components so products, stores and categories are built from the same pieces.",
    solution: "[TODO: describe the finished product in a sentence or two]",
    result: "[TODO: one honest result]",
    features: [
      "Multi-page client-side routing",
      "Reusable product, store and category system",
    ],
    learned: "[TODO: what you learned on KhmerCraft]",
  },
];

/** "Solo", "Team of 4" or a TODO marker */
export function teamLabel(project: Project) {
  if (project.teamSize === null) return "[TODO: team size]";
  return project.teamSize === 1 ? "Solo" : `Team of ${project.teamSize}`;
}

export const featuredProject = projects.find((p) => p.featured) ?? projects[0];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** The project after `slug`, wrapping around — for "Next project" links. */
export function getNextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
}

export type WorkFilter = "all" | "web" | "team" | "solo";

export function matchesFilter(project: Project, filter: WorkFilter) {
  switch (filter) {
    case "all":
      return true;
    case "web":
      return project.categories.includes("web");
    case "team":
      return project.teamSize !== null && project.teamSize > 1;
    case "solo":
      return project.teamSize === 1;
  }
}
