/**
 * Global site content. Anything wrapped in "[TODO: …]" is a placeholder
 * waiting for real information — search the repo for "TODO" to find them all.
 */

// Relative (not "@/…") so next.config.ts can import this file too.
import { filled } from "../lib/content";

export type NavItem = { label: string; href: string };

export type SocialNetwork = "Facebook" | "Instagram" | "Telegram" | "LinkedIn" | "GitHub";

export type Social = {
  label: SocialNetwork;
  /** null = not provided yet; the icon is hidden until it's filled in */
  href: string | null;
};

export type SiteConfig = {
  url: string;
  name: { full: string; short: string };
  role: string;
  /** *asterisks* mark the emphasised words */
  tagline: string;
  /** Scroll-highlight paragraph on the home page. *asterisks* = accent words */
  statement: string;
  /** Short stack line for the hero spec row */
  stackSummary: string;
  description: string;
  location: {
    city: string;
    countryCode: string;
    country: string;
    coordinates: string;
    timeZone: string;
    timeZoneLabel: string;
  };
  email: string;
  /** Shown on the contact page only. `href` is the tel: form, no spaces. */
  phone: { display: string; href: string };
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
  colophon: string;
};

export const site: SiteConfig = {
  // [TODO: domain] — the only place the domain lives (metadata, sitemap, OG).
  url: "https://khemara.dev",
  name: {
    full: "Srun Chankhemara",
    short: "Khemara",
  },
  role: "Full-stack Engineer",
  tagline: "Full-stack engineer building products people *actually* use.",
  // [TODO: confirm statement] — drafted only from facts you gave me; reword freely.
  statement:
    "I’m Khemara, a Software Engineering student at KIT who builds *the whole product* — the interface people touch, the APIs behind it and the database underneath. On team projects I take the *unglamorous backend work* and keep the Git history clean, so the rest of the team can *ship*.",
  stackSummary: "Next.js · TypeScript · PostgreSQL",
  description:
    "Khemara is a full-stack engineer and Software Engineering student at Kirirom Institute of Technology, building web products with Next.js, TypeScript and PostgreSQL.",
  location: {
    city: "Phnom Penh",
    countryCode: "KH",
    country: "Cambodia",
    coordinates: "11.5564° N, 104.9282° E",
    timeZone: "Asia/Phnom_Penh",
    timeZoneLabel: "ICT",
  },
  email: "chankhemarasrun@gmail.com",
  phone: { display: "+855 90 333 775", href: "tel:+85590333775" },
  availability: {
    openTo: "[TODO: internship / full-time / freelance]",
    startDate: "[TODO: start date]",
    remote: "[TODO: remote / hybrid / on-site]",
    replyTime: "[TODO: usual reply time, e.g. within two days]",
  },
  cv: {
    // The résumé links also check at build time that this file exists and
    // isn't the old placeholder (see next.config.ts), so they never point at a broken file.
    // Generated from data/cv.ts by `npm run cv`. Every résumé link uses these two values.
    href: "/cv/Srun-Chankhemara-CV.pdf",
    fileName: "Srun-Chankhemara-CV.pdf",
    isPlaceholder: false,
  },
  // Paste a full URL to show that icon (footer and contact page); null hides it.
  socials: [
    { label: "Facebook", href: null }, // e.g. "https://www.facebook.com/your.name"
    { label: "Instagram", href: null }, // e.g. "https://www.instagram.com/yourname"
    { label: "Telegram", href: null }, // e.g. "https://t.me/yourname"
    { label: "LinkedIn", href: null }, // e.g. "https://www.linkedin.com/in/yourname"
    { label: "GitHub", href: "https://github.com/SrunChankhemara25" },
  ],
  nav: [
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  copyrightYear: 2026,
  colophon: "Next.js · Set in Instrument Serif, Geist & Geist Mono",
};

/** Socials that actually have a link. */
/** The public email, or null while it's still a placeholder (email UI is hidden). */
export const publicEmail = filled(site.email);

/**
 * Attributes for every résumé link: saves as Srun-Chankhemara-CV.pdf, and
 * where a browser ignores `download` (most phones) it opens in a new tab.
 */
export const cvLinkProps = {
  href: site.cv.href,
  download: site.cv.fileName,
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

/** True when the CV is marked real AND public/cv/khemara-cv.pdf exists (checked in next.config.ts). */
export const cvReady = !site.cv.isPlaceholder && process.env.CV_FILE_READY === "true";

export const activeSocials = site.socials.filter(
  (s): s is Social & { href: string } => s.href !== null,
);
