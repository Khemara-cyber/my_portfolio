import Image from "next/image";
import { Wireframe } from "@/components/ui/Wireframe";
import type { Media } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Fills its (positioned) parent: the real image when `src` exists,
 * otherwise the blueprint placeholder. The parent owns the aspect ratio.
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
        priority={priority}
        className={cn("object-cover", className)}
      />
    );
  }
  return <Wireframe kind={media.placeholder ?? "dashboard"} label={media.todo ?? media.alt} className={className} />;
}
