/**
 * About page content. Drafted ONLY from facts you've given — every line
 * marked [TODO] is waiting for your own words.
 */
import type { Media } from "@/data/projects";

export const portrait: Media = {
  // [TODO: portrait] Put the photo in /public/about/portrait.jpg (4:5,
  // at least 1200×1500) and set src to "/about/portrait.jpg".
  src: null,
  alt: "Portrait of Srun Chankhemara",
  ratio: 4 / 5,
  todo: "Portrait photo (4:5)",
};

/** Paragraphs of the bio. The first is your confirmed role; the rest are TODO. */
export const bio: string[] = [
  "I’m Khemara, a full-stack engineer and Software Engineering student at Kirirom Institute of Technology in Cambodia. I build web products end to end with Next.js, TypeScript and PostgreSQL — from the interface down to the database.",
  "On ESAME, a four-person team project, I owned the backend: about 90 API files across the admin, organization, teacher and student modules, plus the team’s Git workflow and merges.",
  "[TODO: a paragraph in your own words — what you enjoy building, what you want to learn next, or what kind of team you want to join.]",
];

export const languages: { name: string; level: string }[] = [
  { name: "Khmer", level: "Native" },
  // Add more, e.g. { name: "English", level: "Professional" }
];

/** Shown after the languages until you've listed them all. Set to null to hide. */
export const languagesNote: string | null = "[TODO: other languages and level]";

/** Optional. Leave null to hide the "Outside of code" block. */
export const interests: string | null = null; // [TODO: optional — interests outside code]
