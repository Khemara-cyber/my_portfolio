/**
 * About page content. Drafted ONLY from facts you've given — every line
 * marked [TODO] is waiting for your own words.
 */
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

/** Paragraphs of the bio. The first is your confirmed role; the rest are TODO. */
export const bio: string[] = [
  "I’m Khemara, a full-stack engineer and Software Engineering student at Kirirom Institute of Technology in Cambodia. I build web products end to end with Next.js, TypeScript and PostgreSQL — from the interface down to the database.",
  "On ESAME, a four-person team project, I owned the backend: about 90 API files across the admin, organization, teacher and student modules, plus the team’s Git workflow and merges.",
  "[TODO: a paragraph in your own words — what you enjoy building, what you want to learn next, or what kind of team you want to join.]",
];

/**
 * "How I work". Drafted only from facts already on the site (the intro and
 * the ESAME case study) — rewrite in your own words whenever you like.
 */
export const principles: { title: string; text: string }[] = [
  {
    title: "The whole stack",
    text: "Interface, API and database in one TypeScript codebase, with Next.js and PostgreSQL.",
  },
  {
    title: "APIs shaped by roles",
    text: "On ESAME the backend is split into admin, organization, teacher and student modules, each with its own API surface.",
  },
  {
    title: "A tidy shared history",
    text: "I ran the Git workflow and merges for ESAME's team of four.",
  },
  {
    title: "Typed from the database up",
    text: "Drizzle ORM schemas and TypeScript keep the database, the API and the interface in step.",
  },
];

export const languages: { name: string; level: string }[] = [
  { name: "Khmer", level: "Native" },
  // Add more, e.g. { name: "English", level: "Professional" }
];

/** Shown after the languages until you've listed them all. Set to null to hide. */
export const languagesNote: string | null = "[TODO: other languages and level]";

/** Optional. Leave null to hide the "Outside of code" block. */
export const interests: string | null = null; // [TODO: optional — interests outside code]
