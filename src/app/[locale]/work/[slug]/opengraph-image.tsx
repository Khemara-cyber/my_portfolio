import { ogImage, OG_SIZE } from "@/lib/og";
import { getProject, getProjects, projectSlugs } from "@/content/projects";
import { site } from "@/content/site";
import { pad } from "@/lib/utils";

export const alt = `Case study by ${site.name.full}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projectSlugs.map((slug) => ({ slug }));
}

/** Share image (English in both languages: the image font has no Khmer glyphs). */
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const projects = getProjects("en");
  const project = getProject((await params).slug, "en") ?? projects[0];
  return ogImage({
    kicker: `Case study ${pad(projects.indexOf(project) + 1)} / ${pad(projects.length)} — ${site.name.short}`,
    title: project.name,
    subtitle: project.summary,
    footer: project.stack.slice(0, 4).join(" · "),
  });
}
