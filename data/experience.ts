/**
 * Education and timeline, in English and Khmer. No work experience was
 * provided yet, so the timeline covers education and projects.
 */
import { localize, same, type L, type Locale } from "@/data/l10n";

type TimelineData = {
  kind: "education" | "project" | "work" | "award";
  /** Mono date label, e.g. "2023 — 2027" */
  period: string;
  title: L;
  org: L;
  description: L;
  href?: string;
};

/** English facts, used by the CV and JSON-LD */
export const education = {
  school: "Kirirom Institute of Technology (KIT)",
  degree: "B.Sc. Software Engineering",
  started: "[TODO: start year]",
  expectedGraduation: "[TODO: expected graduation]",
  currentYear: "[TODO: current year of study]",
  gpa: null as string | null, // [TODO: GPA, or leave null to hide]
};

const educationL = {
  school: { en: education.school, km: "វិទ្យាស្ថានបច្ចេកវិទ្យាគិរីរម្យ (KIT)" },
  degree: { en: education.degree, km: "បរិញ្ញាបត្រវិស្វកម្មកម្មវិធី" },
  currentYear: same(education.currentYear),
};

const timelineData: TimelineData[] = [
  {
    kind: "education",
    period: `${education.started} — ${education.expectedGraduation}`,
    title: { en: "Software Engineering", km: "វិស្វកម្មកម្មវិធី" },
    org: educationL.school,
    description: same("[TODO: one line about your studies or focus at KIT]"),
  },
  {
    kind: "project",
    period: "2026",
    title: { en: "Backend developer, ESAME", km: "អ្នកអភិវឌ្ឍ Backend, ESAME" },
    org: { en: "KIT team project · team of 4", km: "គម្រោងក្រុមនៅ KIT · ក្រុម 4 នាក់" },
    description: {
      en: "Owned the backend: about 90 API files for the admin, organization, teacher and student modules. Ran the team’s Git workflow so four people could merge without blocking each other.",
      km: "ទទួលខុសត្រូវផ្នែក Backend៖ ឯកសារ API ប្រហែល 90 សម្រាប់ម៉ូឌុលអ្នកគ្រប់គ្រង ស្ថាប័ន គ្រូ និងសិស្ស។ គ្រប់គ្រងលំហូរការងារ Git របស់ក្រុម ដើម្បីឱ្យសមាជិកទាំងបួននាក់អាច Merge កូដដោយមិនរាំងស្ទះគ្នា។",
    },
    href: "/work/esame",
  },
  {
    kind: "project",
    period: "[TODO: year]",
    title: same("NexHire"),
    org: same("[TODO: solo or team]"),
    description: {
      en: "A Full-Stack job platform: separate dashboards for employers and job seekers, real-time messaging, Google sign-in and an admin panel.",
      km: "វេទិកាការងារ Full-Stack៖ ផ្ទាំងគ្រប់គ្រងដាច់ដោយឡែកសម្រាប់និយោជក និងអ្នកស្វែងរកការងារ ការផ្ញើសារភ្លាមៗ ការចូលប្រើដោយគណនី Google និងផ្ទាំងអ្នកគ្រប់គ្រង។",
    },
    href: "/work/nexhire",
  },
  {
    kind: "project",
    period: "[TODO: year]",
    title: same("KhmerCraft"),
    org: same("[TODO: solo or team]"),
    description: {
      en: "A marketplace for Cambodian artisans in Angular 18, with products, stores and categories built from shared components.",
      km: "ទីផ្សារសម្រាប់សិប្បករខ្មែរ ដែលបង្កើតដោយ Angular 18 ដោយផលិតផល ហាង និងប្រភេទ ត្រូវបានបង្កើតពី Component រួមគ្នា។",
    },
    href: "/work/khmercraft",
  },
];

export type TimelineEntry = ReturnType<typeof getTimeline>[number];
export const getTimeline = (locale: Locale) => localize(timelineData, locale);
export const getEducation = (locale: Locale) => localize(educationL, locale);
