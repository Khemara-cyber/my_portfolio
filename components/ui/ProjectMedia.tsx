import Image from "next/image";
import type { Media } from "@/data/projects";
import { cn } from "@/lib/utils";

/** A real screenshot exists for this slot. Slots without one are not rendered at all. */
export function hasMedia(media: Media): media is Media & { src: string } {
  return media.src !== null;
}

/**
 * A screenshot filling its positioned parent. The parent owns the aspect
 * ratio (normally the screenshot's own, so nothing is cropped), which keeps
 * the layout stable while the image loads. Renders nothing without a real
 * image: the site never shows a placeholder screenshot.
 */
export function ProjectMedia({
  media,
  sizes,
  priority,
  className,
}: {
  media: Media;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (!hasMedia(media)) return null;
  return (
    <Image
      src={media.src}
      alt={media.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover object-top", className)}
    />
  );
}
