/**
 * About page content, in English and Khmer. Drafted ONLY from facts you've
 * given — every line marked [TODO] is waiting for your own words.
 */
import { localize, same, type L, type Locale } from "@/data/l10n";

export type Photo = { src: string; alt: string; width: number; height: number };

/**
 * Used on the home hero and /about. Replace the file with a larger one
 * when you have it (at least 1200 px wide) — the layout crops to 4:5.
 */
export const portrait: Photo = {
  src: "/images/khemara.png",
  alt: "Srun Chankhemara",
  width: 576,
  height: 576,
};

const data = {
  /** Paragraphs of the bio. The first is your confirmed role; the rest are TODO. */
  bio: [
    {
      en: "I’m Khemara, a full-stack engineer and Software Engineering student at Kirirom Institute of Technology in Cambodia. I build web products end to end with Next.js, TypeScript and PostgreSQL — from the interface down to the database.",
      km: "ខ្ញុំឈ្មោះ Khemara ជាវិស្វករ full-stack និងជានិស្សិតផ្នែកវិស្វកម្មសូហ្វវែរ នៅវិទ្យាស្ថានបច្ចេកវិទ្យាគីរីរម្យ ប្រទេសកម្ពុជា។ ខ្ញុំបង្កើតផលិតផលវេបពីដើមដល់ចប់ ដោយប្រើ Next.js, TypeScript និង PostgreSQL — ចាប់ពី interface រហូតដល់ database។",
    },
    {
      en: "On ESAME, a four-person team project, I owned the backend: about 90 API files across the admin, organization, teacher and student modules, plus the team’s Git workflow and merges.",
      km: "ក្នុងគម្រោង ESAME ដែលជាគម្រោងក្រុមបួននាក់ ខ្ញុំទទួលខុសត្រូវផ្នែក backend៖ ឯកសារ API ប្រហែល 90 ក្នុងម៉ូឌុល admin ស្ថាប័ន គ្រូ និងសិស្ស ព្រមទាំង Git workflow និងការ merge របស់ក្រុម។",
    },
    same("[TODO: a paragraph in your own words — what you enjoy building, what you want to learn next, or what kind of team you want to join.]"),
  ] as L[],

  /** "How I work": four points, drafted only from facts already on the site. */
  principles: [
    {
      title: { en: "The whole stack", km: "គ្រប់ផ្នែកនៃប្រព័ន្ធ" },
      text: {
        en: "Interface, API and database in one TypeScript codebase, with Next.js and PostgreSQL.",
        km: "Interface, API និង database ក្នុង codebase TypeScript តែមួយ ជាមួយ Next.js និង PostgreSQL។",
      },
    },
    {
      title: { en: "APIs shaped by roles", km: "API រៀបចំតាមតួនាទី" },
      text: {
        en: "On ESAME the backend is split into admin, organization, teacher and student modules, each with its own API surface.",
        km: "ក្នុង ESAME ផ្នែក backend ត្រូវបានបែងចែកជាម៉ូឌុល admin ស្ថាប័ន គ្រូ និងសិស្ស ដោយម៉ូឌុលនីមួយៗមាន API ផ្ទាល់ខ្លួន។",
      },
    },
    {
      title: { en: "A tidy shared history", km: "ប្រវត្តិ Git រួមដែលមានសណ្តាប់ធ្នាប់" },
      text: {
        en: "I ran the Git workflow and merges for ESAME's team of four.",
        km: "ខ្ញុំគ្រប់គ្រង Git workflow និងការ merge សម្រាប់ក្រុមបួននាក់របស់ ESAME។",
      },
    },
    {
      title: { en: "Typed from the database up", km: "កំណត់ប្រភេទទិន្នន័យចាប់ពី database" },
      text: {
        en: "Drizzle ORM schemas and TypeScript keep the database, the API and the interface in step.",
        km: "Schema របស់ Drizzle ORM និង TypeScript ធ្វើឲ្យ database, API និង interface ស៊ីគ្នាជានិច្ច។",
      },
    },
  ],

  languages: [{ name: { en: "Khmer", km: "ខ្មែរ" }, level: { en: "Native", km: "ភាសាកំណើត" } }],

  /** Shown after the languages until you've listed them all. Set to null to hide. */
  languagesNote: same("[TODO: other languages and level]") as L | null,
};

export function getAbout(locale: Locale) {
  return localize(data, locale);
}
