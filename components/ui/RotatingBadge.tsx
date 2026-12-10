import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { cn } from "@/lib/utils";

/**
 * Circular "Open to work" badge. Text turns once every 20s; hovering adds
 * a second rotation layer so it speeds up without jumping (see globals.css).
 */
export function RotatingBadge({
  text = "Open to work",
  href = "/contact",
  className,
  style,
}: {
  text?: string;
  href?: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ring = `${text} · ${text} · `.toUpperCase();

  return (
    <TransitionLink
      href={href}
      className={cn("group/badge relative block size-28 rounded-full md:size-36", className)}
      style={style}
    >
      {/* Name comes from this text, not an aria-label, so it matches what's visible */}
      <span className="sr-only">{text}. Get in touch</span>
      <span aria-hidden className="badge-spin absolute inset-0">
        <span className="badge-boost absolute inset-0">
          <svg viewBox="0 0 100 100" className="size-full overflow-visible">
            <defs>
              <path id="badge-ring" d="M50,50 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
            </defs>
            <text className="fill-fg font-mono" fontSize="8.2" letterSpacing="1">
              <textPath href="#badge-ring" textLength="257" lengthAdjust="spacing">
                {ring}
              </textPath>
            </text>
          </svg>
        </span>
      </span>
      <span
        aria-hidden
        className="absolute inset-[29%] flex items-center justify-center rounded-full bg-accent text-on-accent transition-transform duration-500 ease-out group-hover/badge:scale-110"
      >
        <ArrowUpRight strokeWidth={1.25} className="size-5 transition-transform duration-500 ease-out group-hover/badge:rotate-45 md:size-6" />
      </span>
    </TransitionLink>
  );
}
