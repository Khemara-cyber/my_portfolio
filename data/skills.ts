/**
 * Capabilities and tech. No percentages, no "levels": what I use and for what.
 * Tech names stay in English in both languages.
 */
import { localize, same, type L, type Locale } from "@/data/l10n";

type CapabilityData = {
  title: L;
  description: L;
  items: string[];
  /** Secondary list, e.g. "also worked with" */
  also?: { label: L; items: string[] };
};

const capabilityData: CapabilityData[] = [
  {
    title: same("Frontend"),
    description: { en: "Interfaces that feel fast and obvious to use.", km: "ចំណុចប្រទាក់ដែលលឿន និងងាយយល់ពេលប្រើ។" },
    items: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "Angular"],
  },
  {
    title: same("Backend"),
    description: { en: "APIs and databases that stay organized as the product grows.", km: "API និងមូលដ្ឋានទិន្នន័យដែលនៅតែមានរបៀបរៀបរយ ទោះផលិតផលរីកធំឡើង។" },
    items: ["Route Handlers & Server Actions", "Drizzle ORM", "PostgreSQL (Neon)", "NextAuth v5 / OAuth", "REST APIs"],
  },
  {
    title: { en: "Tools", km: "ឧបករណ៍" },
    description: { en: "The workflow that gets code from my laptop to real users.", km: "លំហូរការងារដែលនាំកូដពីកុំព្យូទ័ររបស់ខ្ញុំ ទៅដល់អ្នកប្រើប្រាស់ពិតប្រាកដ។" },
    items: ["Git & GitHub", "Vercel", "Cloudinary"],
    also: { label: { en: "Also worked with", km: "ធ្លាប់ប្រើផងដែរ" }, items: ["Flutter", "Dart"] },
  },
];

export type Capability = ReturnType<typeof getCapabilities>[number];
export const getCapabilities = (locale: Locale) => localize(capabilityData, locale);
/** English, for JSON-LD */
export const capabilities = localize(capabilityData, "en");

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

type StatData = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: L;
};

/** Real, confirmed numbers only. [TODO: add more once you can verify them] */
const statData: StatData[] = [
  { value: 3, label: { en: "Full projects built", km: "គម្រោងពេញលេញ" } },
  { value: 90, prefix: "~", label: { en: "API files on ESAME", km: "ឯកសារ API ក្នុង ESAME" } },
  { value: 4, label: { en: "Team members on ESAME", km: "សមាជិកក្រុម ESAME" } },
];

export const getStats = (locale: Locale) => localize(statData, locale);
