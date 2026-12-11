import { useTranslations } from "next-intl";
import { LiveDemo } from "@/components/demos/LiveDemo";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import type { Media } from "@/data/projects";

/** Projects that have a live demo. */
export const DEMO_SLUGS = ["nexhire", "esame", "khmercraft"];

/**
 * Case studies and /work: the real screenshot once there is one, the live
 * demo until then. (The home page always shows the live demo.)
 */
export function ProjectPreview({ slug, media, sizes, priority }: { slug: string; media: Media; sizes: string; priority?: boolean }) {
  if (media.src || !DEMO_SLUGS.includes(slug)) return <ProjectMedia media={media} sizes={sizes} priority={priority} />;
  return <LiveDemo slug={slug} />;
}

/** Small mono tag for the browser frame's address bar. */
export function LiveTag() {
  const t = useTranslations("common");
  return (
    <span className="text-label flex shrink-0 items-center gap-1.5 text-[0.625rem] text-accent-ink">
      <span aria-hidden className="size-1.5 animate-pulse rounded-full bg-accent-ink motion-reduce:animate-none" />
      {t("livePreview")}
    </span>
  );
}
