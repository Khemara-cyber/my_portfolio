/**
 * Global site content. Anything wrapped in "[TODO: …]" is a placeholder
 * waiting for real information — search the repo for "TODO" to find them all.
 */

import { filled } from "@/lib/content";

export type NavItem = { label: string; href: string };

export type Social = {
  label: string;
  /** null = not provided yet; hidden in the UI until filled in */
  href: string | null;
  handle: string;
};

export type SiteConfig = {
  url: string;
  name: { full: string; short: string };
  role: string;
  intro: string;
  description: string;
  location: {
    city: string;
    countryCode: string;
    country: string;
    timeZone: string;
    timeZoneLabel: string;
  };
  email: string;
  availability: {
    openTo: string;
    startDate: string;
    remote: string;
    replyTime: string;
  };
  cv: { href: string; fileName: string; isPlaceholder: boolean };
  socials: Social[];
  nav: NavItem[];
  copyrightYear: number;
};

export const site: SiteConfig = {
  // [TODO: domain] — the only place the domain lives (metadata, sitemap, OG).
  url: "https://khemara.dev",
  name: {
    full: "Srun Chankhemara",
    short: "Khemara",
  },
  role: "Full-stack Engineer",
  /** Hero sentence. Plain facts, no adjectives. */
  intro:
    "I build web apps end to end — the interface, the API and the database — with Next.js, TypeScript and PostgreSQL.",
  description:
    "Khemara is a full-stack engineer and Software Engineering student at Kirirom Institute of Technology, building web products with Next.js, TypeScript and PostgreSQL.",
  location: {
    city: "Phnom Penh",
    countryCode: "KH",
    country: "Cambodia",
    timeZone: "Asia/Phnom_Penh",
    timeZoneLabel: "ICT",
  },
  // [TODO: email] — every email link, the copy button and the contact
  // form stay hidden until this is a real address.
  email: "[TODO: email]",
  availability: {
    openTo: "[TODO: internship / full-time / freelance]",
    startDate: "[TODO: start date]",
    remote: "[TODO: remote / hybrid / on-site]",
    replyTime: "[TODO: usual reply time, e.g. within two days]",
  },
  cv: {
    // [TODO: CV] — replace public/cv/khemara-cv.pdf with the real file,
    // then set isPlaceholder to false.
    href: "/cv/khemara-cv.pdf",
    fileName: "Srun-Chankhemara-CV.pdf",
    isPlaceholder: true,
  },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/SrunChankhemara25",
      handle: "SrunChankhemara25",
    },
    // [TODO: LinkedIn URL]
    { label: "LinkedIn", href: null, handle: "[TODO]" },
    // [TODO: Telegram URL]
    { label: "Telegram", href: null, handle: "[TODO]" },
  ],
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  copyrightYear: 2026,
};

/** The public email, or null while it's still a placeholder (email UI is hidden). */
export const publicEmail = filled(site.email);

/** True once the real CV replaces the placeholder PDF (résumé links are hidden until then). */
export const cvReady = !site.cv.isPlaceholder;

/** Socials that actually have a link. */
export const activeSocials = site.socials.filter(
  (s): s is Social & { href: string } => s.href !== null,
);
