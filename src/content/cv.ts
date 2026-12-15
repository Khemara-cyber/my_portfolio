/**
 * CV content. Edit here, then run `npm run cv` to regenerate
 * public/cv/Srun-Chankhemara-CV.pdf (the /cv page renders this file).
 *
 * Rules the page follows:
 * - `null` (or an empty list) hides that line or section. Nothing prints
 *   as "___" or "TODO".
 * - Dates: one format everywhere, "Mon YYYY" (e.g. "Aug 2024"), or
 *   "Present" as an end date.
 * - Bullets: past-tense verb + what + how + true scale. No "I".
 */
import { getLanguages } from "@/content/languages";
import { site } from "@/content/site";

export type CvLink = { label: string; href: string };

export type CvProject = {
  name: string;
  /** Shown bold-free in grey after the name, joined with " · " */
  stack: string[];
  /** One line of context under the name */
  context: string;
  start: string | null;
  end: string | null;
  bullets: string[];
};

export type CvEntry = {
  title: string;
  org: string;
  start: string | null;
  end: string | null;
  bullets: string[];
};

export const cv = {
  name: site.name.full,
  title: "Software Engineer",
  location: "Phnom Penh, Cambodia",
  phone: site.phone,
  email: site.email,

  /** Shown as short text; the PDF link goes to `href`. Add LinkedIn / portfolio when ready. */
  links: [
    { label: "github.com/SrunChankhemara25", href: "https://github.com/SrunChankhemara25" },
    // { label: "linkedin.com/in/your-name", href: "https://www.linkedin.com/in/your-name" },
    // { label: "your-domain.com", href: "https://your-domain.com" },
  ] satisfies CvLink[] as CvLink[],

  summary:
    "Software Engineering student at Kirirom Institute of Technology who builds full-stack web products with Next.js, TypeScript and PostgreSQL, from database schema to UI.",
  /** e.g. "a software engineering internship" → "Looking for a software engineering internship." */
  lookingFor: null as string | null,

  education: {
    degree: "B.Sc. Software Engineering",
    school: "Kirirom Institute of Technology (KIT)",
    start: null as string | null, // e.g. "Oct 2023"
    end: null as string | null, // expected graduation, e.g. "Jul 2027"
    gpa: null as string | null, // e.g. "3.6 / 4.0"
  },

  projects: [
    {
      name: "NexHire",
      stack: ["Next.js", "TypeScript", "Drizzle ORM", "PostgreSQL", "Vercel"],
      context: "Full-stack job platform for employers and job seekers.",
      start: null,
      end: null,
      bullets: [
        "Built employer and job seeker dashboards, subscription tiers and an admin panel with live stats.",
        "Implemented real-time messaging across 3 user roles with edit, delete and archive.",
        "Integrated Google OAuth with NextAuth v5, plus email verification and password reset.",
      ],
    },
    {
      name: "ESAME",
      stack: ["Next.js", "Neon PostgreSQL", "Drizzle ORM", "Cloudinary"],
      context: "Online exam platform, KIT team project (team of 4). Role: Backend developer.",
      start: null,
      end: null, // the site lists 2026; add months here, e.g. "Jan 2026" – "Apr 2026"
      bullets: [
        "Built ~90 API files for the admin, organization, teacher and student modules with Next.js and Drizzle ORM.",
        "Managed the Git workflow and resolved merge conflicts for the whole team.",
      ],
    },
    {
      name: "KhmerCraft",
      stack: ["Angular 18", "TypeScript"],
      context: "Marketplace for Cambodian artisans and their crafts.",
      start: null,
      end: null,
      bullets: [
        "Developed a multi-page marketplace in Angular 18 with client-side routing.",
        "Built a reusable product, store and category system shared across every page.",
      ],
    },
  ] satisfies CvProject[] as CvProject[],

  skills: [
    { label: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Angular"] },
    {
      label: "Backend",
      items: ["Node.js", "Route Handlers & Server Actions", "REST APIs", "PostgreSQL", "Drizzle ORM", "NextAuth/OAuth"],
    },
    { label: "Tools", items: ["Git & GitHub", "Vercel", "Cloudinary", "Neon"] },
    { label: "Also", items: ["Flutter", "Dart"] },
  ],

  /** Real jobs or internships only. Empty hides the section. */
  experience: [] as CvEntry[],

  /** Awards and certificates. Empty hides the section. */
  awards: [] as { title: string; issuer: string; date: string | null }[],

  /** From content/languages.ts (shared with About). Level null prints the name alone. */
  languages: getLanguages("en").map((l) => ({ name: l.name, level: l.level?.toLowerCase() ?? null })),
};

/** "Aug 2024 – Present", "Aug 2024", or null when there's no date at all. */
export function cvDates(start: string | null, end: string | null, suffix = "") {
  if (start && end) return `${start} – ${end}${suffix}`;
  if (end) return `${end}${suffix}`;
  return start;
}
