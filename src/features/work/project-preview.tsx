import { LiveDemo } from "@/features/work/demos/live-demo";
import { ProjectMedia } from "@/features/work/project-media";
import type { Media } from "@/content/projects";

/** Projects that have a live demo. */
const DEMO_SLUGS = ["nexhire", "esame", "khmercraft"];

/**
 * Case studies and /work: the real screenshot once there is one, the live
 * demo until then. (The home page always shows the live demo.)
 */
export function ProjectPreview({ slug, media, sizes, priority }: { slug: string; media: Media; sizes: string; priority?: boolean }) {
  if (media.src || !DEMO_SLUGS.includes(slug)) return <ProjectMedia media={media} sizes={sizes} priority={priority} />;
  return <LiveDemo slug={slug} />;
}

