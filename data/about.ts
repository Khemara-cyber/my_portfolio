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

/** The same photo with the background removed (on-device, Apple Vision): the home hero. */
export const portraitCutout: Photo = {
  src: "/images/khemara-cutout-v2.png",
  alt: "Srun Chankhemara",
  width: 576,
  height: 576,
};

const data = {
  /** Paragraphs of the bio. The first is your confirmed role; the rest are TODO. */
  bio: [
    {
      en: "I’m Khemara, a Software Engineering student at Kirirom Institute of Technology in Cambodia. I enjoy problems that cross the whole stack: shaping the data, writing the API and making the final screen feel simple. I’ve built real projects on my own and as the backend developer in a team of four.",
      km: "ខ្ញុំឈ្មោះ ខេមរា ជានិស្សិតផ្នែកវិស្វកម្មកម្មវិធី នៅវិទ្យាស្ថានបច្ចេកវិទ្យាគិរីរម្យ ប្រទេសកម្ពុជា។ ខ្ញុំចូលចិត្តបញ្ហាដែលពាក់ព័ន្ធគ្រប់ផ្នែកនៃកម្មវិធី៖ ការរៀបចំទិន្នន័យ ការសរសេរ API និងការធ្វើឱ្យអេក្រង់ចុងក្រោយងាយស្រួលប្រើ។ ខ្ញុំបានបង្កើតគម្រោងពិតប្រាកដទាំងដោយខ្លួនឯង និងជាអ្នកអភិវឌ្ឍ Backend ក្នុងក្រុមបួននាក់។",
    },
  ] as L[],

  /** "How I work": a short lead (title) and one line behind it. */
  principles: [
    {
      title: { en: "I think in whole products.", km: "ខ្ញុំគិតពីផលិតផលទាំងមូល។" },
      text: {
        en: "I design the database, the API and the screen together, so the pieces fit.",
        km: "ខ្ញុំរចនាមូលដ្ឋានទិន្នន័យ API និងអេក្រង់ជាមួយគ្នា ដើម្បីឱ្យគ្រប់ផ្នែកស៊ីគ្នា។",
      },
    },
    {
      title: { en: "I’m someone a team can rely on.", km: "ខ្ញុំជាមនុស្សដែលក្រុមអាចទុកចិត្តបាន។" },
      text: {
        en: "On ESAME I owned the backend for four developers and sorted out our merges so we could keep shipping.",
        km: "ក្នុងគម្រោង ESAME ខ្ញុំទទួលខុសត្រូវផ្នែក Backend សម្រាប់អ្នកអភិវឌ្ឍបួននាក់ និងដោះស្រាយការ Merge កូដ ដើម្បីឱ្យក្រុមអាចបន្តការងារបាន។",
      },
    },
    {
      title: { en: "I learn by building.", km: "ខ្ញុំរៀនតាមរយៈការបង្កើត។" },
      text: {
        en: "Next.js, Angular and Flutter all started as something I didn’t know, and became a finished project.",
        km: "Next.js, Angular និង Flutter សុទ្ធតែចាប់ផ្តើមពីអ្វីដែលខ្ញុំមិនធ្លាប់ស្គាល់ ហើយក្លាយជាគម្រោងដែលបានបញ្ចប់។",
      },
    },
    {
      title: { en: "I sweat the small things.", km: "ខ្ញុំយកចិត្តទុកដាក់លើរឿងតូចៗ។" },
      text: {
        en: "Clear error messages, fast pages and layouts that hold up on every screen.",
        km: "សារកំហុសច្បាស់លាស់ ទំព័រលឿន និងប្លង់ដែលនៅតែល្អលើគ្រប់អេក្រង់។",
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
