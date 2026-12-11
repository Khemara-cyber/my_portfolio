import { site, activeSocials } from "@/data/site";
import { education } from "@/data/experience";
import type { Project } from "@/data/projects";
import type { Locale } from "@/data/l10n";
import { capabilities } from "@/data/skills";

/** schema.org Person for the home page. Only confirmed facts. */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name.full,
    alternateName: site.name.short,
    jobTitle: site.role,
    description: site.description,
    url: site.url,
    email: `mailto:${site.email}`,
    sameAs: activeSocials.map((s) => s.href),
    address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.countryCode },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.school },
    // Straight from data/skills.ts, so it can't drift from what the site shows
    knowsAbout: capabilities.flatMap((c) => c.items),
  };
}

/** schema.org CreativeWork for a case study. */
export function projectJsonLd(project: Project) {
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    description: project.summary,
    url: `${site.url}/en/work/${project.slug}`,
    keywords: project.stack.join(", "),
    author: { "@type": "Person", name: site.name.full, url: site.url },
    ...(/^\d{4}$/.test(project.year) ? { dateCreated: project.year } : {}),
  };
}

/**
 * Canonical + hreflang links for a page: en, km and x-default (English).
 * `path` is the page without the locale, e.g. "/work".
 */
export function alternates(locale: Locale, path: string) {
  return {
    canonical: `/${locale}${path}`,
    languages: { en: `/en${path}`, km: `/km${path}`, "x-default": `/en${path}` },
  };
}
