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
  school: { en: education.school, km: "វិទ្យាស្ថានបច្ចេកវិទ្យាគីរីរម្យ (KIT)" },
  degree: { en: education.degree, km: "បរិញ្ញាបត្រវិស្វកម្មសូហ្វវែរ" },
  currentYear: same(education.currentYear),
};

const timelineData: TimelineData[] = [
  {
    kind: "education",
    period: `${education.started} — ${education.expectedGraduation}`,
    title: { en: "Software Engineering", km: "វិស្វកម្មសូហ្វវែរ" },
    org: educationL.school,
    description: same("[TODO: one line about your studies or focus at KIT]"),
  },
  {
    kind: "project",
    period: "2026",
    title: { en: "Backend developer, ESAME", km: "អ្នកអភិវឌ្ឍ backend, ESAME" },
    org: { en: "KIT team project · team of 4", km: "គម្រោងក្រុមនៅ KIT · ក្រុម 4 នាក់" },
    description: {
      en: "Built about 90 API files for the admin, organization, teacher and student modules and handled the team's Git workflow.",
      km: "បានបង្កើតឯកសារ API ប្រហែល 90 សម្រាប់ម៉ូឌុល admin ស្ថាប័ន គ្រូ និងសិស្ស ហើយគ្រប់គ្រង Git workflow របស់ក្រុម។",
    },
    href: "/work/esame",
  },
  {
    kind: "project",
    period: "[TODO: year]",
    title: same("NexHire"),
    org: same("[TODO: solo or team]"),
    description: {
      en: "Full-stack job platform with role-based dashboards, messaging, OAuth and an admin panel.",
      km: "វេទិកាស្វែងរកការងារ full-stack ជាមួយផ្ទាំងគ្រប់គ្រងតាមតួនាទី ការផ្ញើសារ OAuth និងផ្ទាំង admin។",
    },
    href: "/work/nexhire",
  },
  {
    kind: "project",
    period: "[TODO: year]",
    title: same("KhmerCraft"),
    org: same("[TODO: solo or team]"),
    description: {
      en: "Artisan marketplace in Angular 18 with a reusable product, store and category system.",
      km: "ទីផ្សារសិប្បករដែលបង្កើតដោយ Angular 18 ជាមួយប្រព័ន្ធផលិតផល ហាង និងប្រភេទ ដែលអាចប្រើឡើងវិញបាន។",
    },
    href: "/work/khmercraft",
  },
];

export type TimelineEntry = ReturnType<typeof getTimeline>[number];
export const getTimeline = (locale: Locale) => localize(timelineData, locale);
export const getEducation = (locale: Locale) => localize(educationL, locale);
