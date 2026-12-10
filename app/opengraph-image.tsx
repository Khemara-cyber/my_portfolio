import { ogImage, OG_SIZE } from "@/lib/og";
import { site } from "@/data/site";

export const alt = `${site.name.full} — ${site.role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    kicker: `${site.name.short} — Portfolio`,
    title: site.name.full,
    subtitle: `${site.role} building web products with ${site.stackSummary.replace(/ · /g, ", ")}.`,
    footer: `${site.location.city}, ${site.location.country}`,
  });
}
