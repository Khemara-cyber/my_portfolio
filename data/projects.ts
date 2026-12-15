/**
 * Projects. Shape is designed to map 1:1 onto a future `projects` table
 * (Drizzle + Neon / Supabase) — components only ever see `Project`.
 *
 * Copy marked "[TODO: …]" is waiting for real facts; a case study section
 * with nothing real in it isn't shown. Overview/approach text below is
 * drafted ONLY from features you listed — confirm it. Never add numbers,
 * dates or outcomes that aren't true.
 */

import { localize, same, type L, type Locale, type Localized } from "@/data/l10n";

export type ProjectCategory = "web";

export type WireframeKind = "dashboard" | "exam" | "store";

type MediaData = {
  /**
   * Where the screenshot goes: public/images/projects/<slug>/<file>.
   * The case study shows it only once the file exists. null = none planned.
   */
  src: string | null;
  /** Which blueprint layout to draw while `src` is null */
  placeholder?: WireframeKind;
  alt: L;
  /** width / height, e.g. 16/10 for web, 9/19.5 for mobile */
  ratio: number;
  todo?: string;
};

type ProjectData = {
  slug: string;
  name: string;
  /** One line for lists and cards */
  summary: L;
  categories: ProjectCategory[];
  role: L;
  /** 1 = solo. null = not provided yet */
  teamSize: number | null;
  duration: L;
  year: string;
  stack: string[];
  links: { live: string | null; github: string | null };
  featured: boolean;
  cover: MediaData;
  gallery: MediaData[];
  overview: L;
  /** "My role" chapter: what I did on the project */
  myRole: L;
  problem: L;
  approach: L;
  solution: L;
  result: L;
  features: L[];
  learned: L;
  /** "Key decisions": what I chose and why. Empty = the section is hidden. */
  decisions: { title: L; why: L }[];
  /** "Challenges and how I solved them". Empty = hidden. */
  challenges: { challenge: L; solution: L }[];
};

export type Media = Localized<MediaData>;
export type Project = Localized<ProjectData>;

const TODO = (text: string) => same(`[TODO: ${text}]`);

const data: ProjectData[] = [
  {
    slug: "nexhire",
    name: "NexHire",
    summary: {
      en: "Hiring shouldn’t feel like guesswork. NexHire gives employers and job seekers one place to post jobs, apply and talk in real time.",
      km: "ការជ្រើសរើសបុគ្គលិកមិនគួរពិបាកទាយទេ។ NexHire ផ្តល់កន្លែងតែមួយសម្រាប់និយោជក និងអ្នកស្វែងរកការងារ ដើម្បីប្រកាសការងារ ដាក់ពាក្យ និងសន្ទនាគ្នាភ្លាមៗ។",
    },
    categories: ["web"],
    role: TODO("role"),
    teamSize: null, // [TODO: team size]
    duration: TODO("duration"),
    year: "[TODO: year]",
    stack: ["Next.js", "TypeScript", "Drizzle ORM", "PostgreSQL", "NextAuth v5", "Cloudinary", "Vercel"],
    links: { live: null, github: null }, // [TODO: live + GitHub links]
    featured: true,
    cover: {
      src: null,
      alt: { en: "NexHire employer dashboard", km: "ផ្ទាំងគ្រប់គ្រងរបស់និយោជកក្នុង NexHire" },
      ratio: 16 / 10,
      placeholder: "dashboard",
      todo: "NexHire dashboard screenshot (16:10)",
    },
    gallery: [
      { src: "/images/projects/nexhire/job-seeker-dashboard.png", alt: { en: "NexHire job seeker dashboard", km: "ផ្ទាំងគ្រប់គ្រងរបស់អ្នកស្វែងរកការងារក្នុង NexHire" }, ratio: 16 / 10, todo: "Job seeker dashboard (16:10)" },
      { src: "/images/projects/nexhire/messages.png", alt: { en: "NexHire messaging view", km: "ផ្ទាំងផ្ញើសារក្នុង NexHire" }, ratio: 16 / 10, todo: "Messaging view (16:10)" },
      { src: "/images/projects/nexhire/admin.png", alt: { en: "NexHire admin panel", km: "ផ្ទាំងអ្នកគ្រប់គ្រងក្នុង NexHire" }, ratio: 16 / 10, todo: "Admin panel with live stats (16:10)" },
    ],
    overview: {
      en: "NexHire is a job platform with separate dashboards for employers and job seekers, real-time messaging between three roles, subscription tiers and an admin panel with live statistics.",
      km: "NexHire ជាវេទិកាស្វែងរកការងារ ដែលមានផ្ទាំងគ្រប់គ្រងដាច់ដោយឡែកសម្រាប់និយោជក និងអ្នកស្វែងរកការងារ ការផ្ញើសារភ្លាមៗរវាងតួនាទីទាំងបី កម្រិតគម្រោងជាវ និងផ្ទាំងអ្នកគ្រប់គ្រង ដែលបង្ហាញស្ថិតិផ្ទាល់។",
    },
    myRole: TODO("what you did on NexHire"),
    problem: TODO("the problem NexHire set out to solve, in your words"),
    approach: {
      en: "Built on the Next.js App Router with TypeScript, Drizzle ORM and PostgreSQL. Authentication uses NextAuth v5 with Google OAuth, email verification and password reset; media uploads go through Cloudinary.",
      km: "បង្កើតលើ Next.js App Router ជាមួយ TypeScript, Drizzle ORM និង PostgreSQL។ ការផ្ទៀងផ្ទាត់អត្តសញ្ញាណប្រើ NextAuth v5 ជាមួយ Google OAuth ការផ្ទៀងផ្ទាត់អ៊ីមែល និងការកំណត់ពាក្យសម្ងាត់ឡើងវិញ ហើយការបង្ហោះឯកសារមេឌៀឆ្លងកាត់ Cloudinary។",
    },
    solution: {
      en: "Role-based dashboards for employers and job seekers, a messaging system across three roles with edit, delete and archive, subscription tiers, and an admin panel showing live platform stats.",
      km: "ផ្ទាំងគ្រប់គ្រងតាមតួនាទីសម្រាប់និយោជក និងអ្នកស្វែងរកការងារ ប្រព័ន្ធផ្ញើសាររវាងតួនាទីទាំងបី ដែលអាចកែ លុប និងរក្សាទុកសារ កម្រិតគម្រោងជាវ និងផ្ទាំងអ្នកគ្រប់គ្រង ដែលបង្ហាញស្ថិតិរបស់វេទិកាផ្ទាល់។",
    },
    result: TODO("one honest result — users, feedback, grade or what it proved"),
    features: [
      { en: "Employer and job seeker dashboards", km: "ផ្ទាំងគ្រប់គ្រងសម្រាប់និយោជក និងអ្នកស្វែងរកការងារ" },
      { en: "Real-time messaging across three roles (edit, delete, archive)", km: "ការផ្ញើសារភ្លាមៗរវាងតួនាទីទាំងបី (កែ លុប រក្សាទុក)" },
      { en: "Google OAuth with NextAuth v5", km: "Google OAuth ជាមួយ NextAuth v5" },
      { en: "Email verification and password reset", km: "ការផ្ទៀងផ្ទាត់អ៊ីមែល និងការកំណត់ពាក្យសម្ងាត់ឡើងវិញ" },
      { en: "Subscription tiers", km: "កម្រិតគម្រោងជាវ" },
      { en: "Cloudinary media uploads", km: "ការបង្ហោះមេឌៀតាម Cloudinary" },
      { en: "Admin panel with live stats", km: "ផ្ទាំងអ្នកគ្រប់គ្រងជាមួយស្ថិតិផ្ទាល់" },
    ],
    learned: TODO("what you learned building NexHire"),
    decisions: [], // [TODO: 2–3 key decisions on NexHire, each with the "why"]
    challenges: [], // [TODO: challenges on NexHire and how you solved them]
  },
  {
    slug: "esame",
    name: "ESAME",
    summary: {
      en: "Running exams on paper takes time and paperwork. ESAME moves the whole process online, from creating an exam to students joining with a single code.",
      km: "ការរៀបចំប្រឡងលើក្រដាសចំណាយពេល និងឯកសារច្រើន។ ESAME នាំដំណើរការទាំងមូលមកដាក់អនឡាញ ចាប់ពីការបង្កើតវិញ្ញាសា រហូតដល់សិស្សចូលប្រឡងដោយប្រើលេខកូដតែមួយ។",
    },
    categories: ["web"],
    role: { en: "Backend developer", km: "អ្នកអភិវឌ្ឍ Backend" },
    teamSize: 4,
    duration: TODO("duration"),
    year: "2026",
    stack: ["Next.js", "TypeScript", "Neon PostgreSQL", "Drizzle ORM", "Cloudinary", "Vercel"],
    links: { live: null, github: null }, // [TODO: live + GitHub links]
    featured: false,
    cover: {
      src: null,
      alt: { en: "ESAME exam interface", km: "ផ្ទាំងប្រឡងក្នុង ESAME" },
      ratio: 16 / 10,
      placeholder: "exam",
      todo: "ESAME exam screen (16:10)",
    },
    gallery: [
      { src: "/images/projects/esame/join.png", alt: { en: "ESAME student join screen", km: "ផ្ទាំងចូលប្រឡងរបស់សិស្សក្នុង ESAME" }, ratio: 16 / 10, todo: "Student ID + exam code join (16:10)" },
      { src: "/images/projects/esame/teacher-dashboard.png", alt: { en: "ESAME teacher dashboard", km: "ផ្ទាំងគ្រប់គ្រងរបស់គ្រូក្នុង ESAME" }, ratio: 16 / 10, todo: "Teacher dashboard (16:10)" },
    ],
    overview: {
      en: "ESAME is an online exam platform built as a four-person team project at KIT, with admin, organization, teacher and student roles. Students join an exam with their student ID and an exam code.",
      km: "ESAME ជាវេទិកាប្រឡងអនឡាញ ដែលបង្កើតឡើងជាគម្រោងក្រុមបួននាក់នៅ KIT មានតួនាទីអ្នកគ្រប់គ្រង ស្ថាប័ន គ្រូ និងសិស្ស។ សិស្សចូលប្រឡងដោយប្រើអត្តលេខសិស្ស និងលេខកូដប្រឡង។",
    },
    myRole: {
      en: "I owned the backend: about 90 API files covering the admin, organization, teacher and student modules, on Next.js with Neon PostgreSQL and Drizzle ORM. I also handled the team’s Git workflow and merge conflicts.",
      km: "ខ្ញុំទទួលខុសត្រូវផ្នែក Backend៖ ឯកសារ API ប្រហែល 90 ដែលគ្របដណ្តប់ម៉ូឌុលអ្នកគ្រប់គ្រង ស្ថាប័ន គ្រូ និងសិស្ស ដោយប្រើ Next.js ជាមួយ Neon PostgreSQL និង Drizzle ORM។ ខ្ញុំក៏គ្រប់គ្រងលំហូរការងារ Git និងដោះស្រាយការប៉ះទង្គិចពេល Merge របស់ក្រុមផងដែរ។",
    },
    problem: TODO("the problem ESAME set out to solve"),
    approach: TODO("how ESAME was built, beyond your own part"),
    solution: {
      en: "A role-based exam system where each role gets its own API surface, and students enter exams with a student ID and exam code instead of a full account flow.",
      km: "ប្រព័ន្ធប្រឡងតាមតួនាទី ដែលតួនាទីនីមួយៗមាន API ផ្ទាល់ខ្លួន ហើយសិស្សចូលប្រឡងដោយប្រើអត្តលេខសិស្ស និងលេខកូដប្រឡង ជំនួសឱ្យការបង្កើតគណនីពេញលេញ។",
    },
    result: TODO("one honest result — grade, usage, feedback"),
    features: [
      { en: "Admin, organization, teacher and student roles", km: "តួនាទីអ្នកគ្រប់គ្រង ស្ថាប័ន គ្រូ និងសិស្ស" },
      { en: "Exam access with student ID + exam code", km: "ចូលប្រឡងដោយអត្តលេខសិស្ស + លេខកូដប្រឡង" },
      { en: "~90 backend API files across four modules", km: "ឯកសារ API ផ្នែក Backend ប្រហែល 90 ក្នុងម៉ូឌុលបួន" },
      { en: "Cloudinary media handling", km: "ការគ្រប់គ្រងមេឌៀតាម Cloudinary" },
    ],
    learned: TODO("what you learned on ESAME — e.g. working in a team Git workflow"),
    decisions: [], // [TODO: 2–3 key decisions on ESAME, each with the "why"]
    challenges: [
      {
        challenge: { en: "Four developers merging into one codebase.", km: "អ្នកអភិវឌ្ឍបួននាក់ Merge កូដចូលក្នុងគម្រោងតែមួយ។" },
        solution: {
          en: "I ran the team’s Git workflow and resolved the merge conflicts, so all four of us could merge without blocking each other.",
          km: "ខ្ញុំគ្រប់គ្រងលំហូរការងារ Git របស់ក្រុម និងដោះស្រាយការប៉ះទង្គិចពេល Merge ដើម្បីឱ្យយើងទាំងបួននាក់អាច Merge កូដដោយមិនរាំងស្ទះគ្នា។",
        },
      },
      // [TODO: other challenges on ESAME]
    ],
  },
  {
    slug: "khmercraft",
    name: "KhmerCraft",
    summary: {
      en: "Cambodian artisans make beautiful work, but few people can find it online. KhmerCraft gives their crafts a home on the web.",
      km: "សិប្បករខ្មែរបង្កើតស្នាដៃដ៏ស្រស់ស្អាត ប៉ុន្តែមានមនុស្សតិចណាស់ដែលអាចរកឃើញតាមអនឡាញ។ KhmerCraft ផ្តល់ផ្ទះមួយសម្រាប់ស្នាដៃរបស់ពួកគេនៅលើអ៊ីនធឺណិត។",
    },
    categories: ["web"],
    role: TODO("role"),
    teamSize: null, // [TODO: team size]
    duration: TODO("duration"),
    year: "[TODO: year]",
    stack: ["Angular 18", "TypeScript"],
    links: { live: null, github: null }, // [TODO: live + GitHub links]
    featured: false,
    cover: {
      src: null,
      alt: { en: "KhmerCraft marketplace home page", km: "ទំព័រដើមនៃទីផ្សារ KhmerCraft" },
      ratio: 16 / 10,
      placeholder: "store",
      todo: "KhmerCraft home page (16:10)",
    },
    gallery: [
      { src: "/images/projects/khmercraft/product.png", alt: { en: "KhmerCraft product page", km: "ទំព័រផលិតផលក្នុង KhmerCraft" }, ratio: 16 / 10, todo: "Product page (16:10)" },
      { src: "/images/projects/khmercraft/store.png", alt: { en: "KhmerCraft store page", km: "ទំព័រហាងក្នុង KhmerCraft" }, ratio: 16 / 10, todo: "Store page (16:10)" },
    ],
    overview: {
      en: "KhmerCraft is a marketplace for Cambodian artisans, built in Angular 18 with multi-page client-side routing and a reusable product, store and category system.",
      km: "KhmerCraft ជាទីផ្សារសម្រាប់សិប្បករខ្មែរ ដែលបង្កើតដោយ Angular 18 មាន client-side routing ច្រើនទំព័រ និងប្រព័ន្ធផលិតផល ហាង និងប្រភេទ ដែលអាចប្រើឡើងវិញបាន។",
    },
    myRole: TODO("what you did on KhmerCraft"),
    problem: TODO("the problem KhmerCraft set out to solve"),
    approach: {
      en: "Angular 18 with client-side routing across multiple pages, and shared components so products, stores and categories are built from the same pieces.",
      km: "Angular 18 ជាមួយ client-side routing ឆ្លងកាត់ទំព័រច្រើន និង Component រួមគ្នា ដើម្បីឱ្យផលិតផល ហាង និងប្រភេទ ត្រូវបានបង្កើតពីផ្នែកដូចគ្នា។",
    },
    solution: TODO("describe the finished product in a sentence or two"),
    result: TODO("one honest result"),
    features: [
      { en: "Multi-page client-side routing", km: "client-side routing ច្រើនទំព័រ" },
      { en: "Reusable product, store and category system", km: "ប្រព័ន្ធផលិតផល ហាង និងប្រភេទ ដែលអាចប្រើឡើងវិញបាន" },
    ],
    learned: TODO("what you learned on KhmerCraft"),
    decisions: [], // [TODO: 2–3 key decisions on KhmerCraft, each with the "why"]
    challenges: [], // [TODO: challenges on KhmerCraft and how you solved them]
  },
];

/** Every project in the given language. */
export function getProjects(locale: Locale): Project[] {
  return localize(data, locale);
}

export function getProject(slug: string, locale: Locale) {
  return getProjects(locale).find((p) => p.slug === slug);
}

export function getNextProject(slug: string, locale: Locale) {
  const all = getProjects(locale);
  const i = all.findIndex((p) => p.slug === slug);
  return all[(i + 1) % all.length];
}

/** Slugs, for static params and the sitemap */
export const projectSlugs = data.map((p) => p.slug);
/** Names, for the command menu (same in both languages) */
export const projectNames = data.map((p) => ({ slug: p.slug, name: p.name }));
