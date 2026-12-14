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

/** English, for JSON-LD */
export const capabilities = localize(capabilityData, "en");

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

/** The four layers of a product, as drawn in the home "stack" section. */
type LayerData = { key: "interface" | "server" | "data" | "ship"; title: L; text: L; items: string[] };

const layerData: LayerData[] = [
  {
    key: "interface",
    title: { en: "Interface", km: "ចំណុចប្រទាក់" },
    text: {
      en: "Screens that feel quick and obvious: server-rendered pages, typed components and layouts that hold up on any screen.",
      km: "អេក្រង់ដែលលឿន និងងាយយល់៖ ទំព័រដែលបង្កើតនៅលើម៉ាស៊ីនមេ Component ដែលមានប្រភេទច្បាស់ និងប្លង់ដែលល្អលើគ្រប់អេក្រង់។",
    },
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Angular"],
  },
  {
    key: "server",
    title: { en: "Server", km: "ម៉ាស៊ីនមេ" },
    text: {
      en: "Route handlers, server actions and REST APIs, with sign-in through NextAuth and Google.",
      km: "Route Handlers, Server Actions និង REST API ជាមួយការចូលប្រើតាម NextAuth និង Google។",
    },
    items: ["Route Handlers", "Server Actions", "REST APIs", "NextAuth v5"],
  },
  {
    key: "data",
    title: { en: "Data", km: "ទិន្នន័យ" },
    text: {
      en: "I design the schema first, in PostgreSQL with Drizzle ORM, and keep images and files on Cloudinary.",
      km: "ខ្ញុំរចនា Schema មុនគេ ក្នុង PostgreSQL ជាមួយ Drizzle ORM ហើយរក្សារូបភាព និងឯកសារនៅលើ Cloudinary។",
    },
    items: ["PostgreSQL (Neon)", "Drizzle ORM", "Cloudinary"],
  },
  {
    key: "ship",
    title: { en: "Ship", km: "ដាក់ឱ្យប្រើ" },
    text: {
      en: "A Git workflow a whole team can merge on without blocking each other, and deploys on Vercel.",
      km: "លំហូរការងារ Git ដែលក្រុមទាំងមូលអាច Merge កូដដោយមិនរាំងស្ទះគ្នា និងការដាក់ឱ្យប្រើលើ Vercel។",
    },
    items: ["Git & GitHub", "Vercel"],
  },
];

export type StackLayer = ReturnType<typeof getLayers>[number];
export const getLayers = (locale: Locale) => localize(layerData, locale);
/** Other tools I've used, shown under the layers */
export const alsoUsed = ["Flutter", "Dart"];

/** Capabilities in one language (the Stack page's toolbox). */
export const getCapabilities = (locale: Locale) => localize(capabilityData, locale);
