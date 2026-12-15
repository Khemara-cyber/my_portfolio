import Image from "next/image";
import type { Media } from "@/content/projects";
import { cn } from "@/lib/utils";

/**
 * Fills its (positioned) parent with the real image. Without one it renders
 * nothing (never a sketch or placeholder). The parent owns the aspect ratio.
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
  if (media.src) {
    return (
      <Image
        src={media.src}
        alt={media.alt}
        fill
        sizes={sizes}
        preload={priority}
        className={cn("object-cover", className)}
      />
    );
  }
  return null;
}
