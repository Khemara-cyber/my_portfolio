/**
 * Global site content. Anything wrapped in "[TODO: …]" is a placeholder
 * waiting for real information — search the repo for "TODO" to find them all.
 */

// Relative (not "@/…") so next.config.ts can import this file too.
// Relative on purpose: next.config.ts imports this file, and the @/ alias
// doesn't resolve there.
import { filled } from "../lib/content";
import { localize, same, type L, type Locale } from "../lib/l10n";

/** `key` is the label in messages/*.json (common.work, …) */
type NavItem = { key: "work" | "about" | "stack" | "lab" | "contact"; href: string };

type SocialNetwork = "Facebook" | "Instagram" | "Telegram" | "LinkedIn" | "GitHub";

export type Social = {
  label: SocialNetwork;
  /** null = not provided yet; the icon is hidden until it's filled in */
  href: string | null;
};

export type SiteConfig = {
  url: string;
  name: { full: string; short: string };
  /** The name written in Khmer, shown on Khmer pages */
  nameKm: { full: string; short: string };
  /** English role, for metadata and JSON-LD (the UI uses messages) */
  role: string;
  description: string;
  location: {
    city: L;
    countryCode: string;
    country: L;
  };
  email: string;
  /** Shown on the contact page only. `href` is the tel: form, no spaces. */
  phone: { display: string; href: string };
  availability: {
    openTo: L;
    startDate: L;
    remote: L;
    replyTime: L;
  };
  cv: { href: string; fileName: string; isPlaceholder: boolean };
  socials: Social[];
  nav: NavItem[];
};

export const site: SiteConfig = {
  // [TODO: domain] — the only place the domain lives (metadata, sitemap, OG).
  url: "https://khemara.dev",
  name: {
    full: "Srun Chankhemara",
    short: "Khemara",
  },
  nameKm: {
    full: "ស្រ៊ុន ច័ន្ទខេមរា",
    short: "ខេមរា",
  },
  role: "Software Engineer",
  description:
    "Khemara is a software engineer and Software Engineering student at Kirirom Institute of Technology. He builds web products with Next.js, TypeScript and PostgreSQL.",
  location: {
    city: { en: "Phnom Penh", km: "ភ្នំពេញ" },
    countryCode: "KH",
    country: { en: "Cambodia", km: "កម្ពុជា" },
  },
  email: "chankhemarasrun@gmail.com",
  phone: { display: "+855 90 333 775", href: "tel:+85590333775" },
  availability: {
    openTo: same("[TODO: internship / full-time / freelance]"),
    startDate: same("[TODO: start date]"),
    remote: same("[TODO: remote / hybrid / on-site]"),
    replyTime: same("[TODO: usual reply time, e.g. within two days]"),
  },
  cv: {
    // The résumé links also check at build time that this file exists and
    // isn't the old placeholder (see next.config.ts), so they never point at a broken file.
    // Generated from content/cv.ts by `npm run cv`. Every résumé link uses these two values.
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
    { key: "work", href: "/work" },
    { key: "about", href: "/about" },
    { key: "stack", href: "/stack" },
    { key: "lab", href: "/lab" },
    { key: "contact", href: "/contact" },
  ],
};

/** Socials that actually have a link. */
/** The public email, or null while it's still a placeholder (email UI is hidden). */
export const publicEmail = filled(site.email);

/**
 * Attributes for every résumé link: saves as Srun-Chankhemara-CV.pdf, and
 * where a browser ignores `download` (most phones) it opens in a new tab.
 */
const cvLinkProps = {
  href: site.cv.href,
  download: site.cv.fileName,
  target: "_blank",
  rel: "noopener noreferrer",
} as const;

/** True when the CV is marked real AND public/cv/khemara-cv.pdf exists (checked in next.config.ts). */
export const cvReady = !site.cv.isPlaceholder && process.env.CV_FILE_READY === "true";

/**
 * Résumé link for a language: the English CV in both, unless a Khmer one
 * (…-km.pdf) has been added to public/cv, which Khmer mode then uses.
 */
export function cvLink(locale: Locale) {
  if (locale === "km" && process.env.CV_KM_READY === "true") {
    return { ...cvLinkProps, href: site.cv.href.replace(/\.pdf$/, "-km.pdf"), download: site.cv.fileName.replace(/\.pdf$/, "-km.pdf") };
  }
  return cvLinkProps;
}

/** Site content in one language. */
export const getSite = (locale: Locale) => localize(site, locale);

/** My name as shown on a page in `locale` (Khmer script on Khmer pages). */
export const displayName = (locale: Locale) => (locale === "km" ? site.nameKm : site.name);

export const activeSocials = site.socials.filter(
  (s): s is Social & { href: string } => s.href !== null,
);

/**
 * The repositories shown on /lab, in this order. Edit freely: names of
 * public repos on my GitHub account. Any that can't be loaded are skipped.
 */
export const labRepos = ["nexhire", "khmer-craft", "game-arena-mobile-app", "cert-chain", "face-anti-spoofing", "sketch-to-photo"];
