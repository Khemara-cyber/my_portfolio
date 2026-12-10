import { ogImage, OG_SIZE } from "@/lib/og";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { pad } from "@/lib/utils";

export const alt = `Case study by ${site.name.full}`;
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug) ?? projects[0];
  return ogImage({
    kicker: `Case study ${pad(projects.indexOf(project) + 1)} / ${pad(projects.length)} — ${site.name.short}`,
    title: project.name,
    subtitle: project.summary,
    footer: project.stack.slice(0, 4).join(" · "),
  });
}
