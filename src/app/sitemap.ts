import type { MetadataRoute } from "next";
import { projectSlugs } from "@/content/projects";
import { site } from "@/content/site";

/** Every page in both languages, each listing its other-language version. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...["", "/work", "/about", "/stack", "/journey", "/lab", "/resume", "/contact"].map((path) => ({ path, priority: path === "" ? 1 : 0.8, changeFrequency: "monthly" as const })),
    ...projectSlugs.map((slug) => ({ path: `/work/${slug}`, priority: 0.7, changeFrequency: "yearly" as const })),
  ];
  return paths.flatMap(({ path, priority, changeFrequency }) =>
    (["en", "km"] as const).map((locale) => ({
      url: `${site.url}/${locale}${path}`,
      changeFrequency,
      priority,
      alternates: { languages: { en: `${site.url}/en${path}`, km: `${site.url}/km${path}` } },
    })),
  );
}
