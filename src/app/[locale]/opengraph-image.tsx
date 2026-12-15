import { ogImage, OG_SIZE } from "@/lib/og";
import { site } from "@/content/site";
import { routing } from "@/i18n/routing";

export const alt = `${site.name.full} — ${site.role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

/** Share image (English in both languages: the image font has no Khmer glyphs). */
export default function Image() {
  return ogImage({
    kicker: `${site.name.short} — Portfolio`,
    title: site.name.full,
    subtitle: `${site.role} building web products with Next.js, TypeScript and PostgreSQL.`,
    footer: `${site.location.city.en}, ${site.location.country.en}`,
  });
}
