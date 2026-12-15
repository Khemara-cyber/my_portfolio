import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn, isExternal } from "@/lib/utils";

/**
 * primary:   the one main action on a screen. Red fill; hover lightens it
 *            (150ms), adds a soft red glow and nudges the arrow 3px;
 *            press 0.97. Nothing ever scales up.
 * secondary: hairline pill; hover fills it with dark red from the bottom
 *            (clip-path, 250ms) and turns the border to the red tint.
 * ghost:     text only; the underline draws in from the left.
 */
export type Variant = "primary" | "secondary" | "ghost";

const base = "btn group/btn select-none disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary: cn(
    "bg-accent text-on-accent",
    "hover:bg-accent-hover hover:shadow-[0_10px_32px_-8px_var(--glow)] focus-visible:shadow-[0_10px_32px_-8px_var(--glow)]",
  ),
  secondary: cn(
    "border border-border-strong text-fg",
    // dark-red fill rising from the bottom
    "before:absolute before:inset-0 before:-z-10 before:bg-surface before:[clip-path:inset(100%_0_0_0)] before:transition-[clip-path] before:duration-(--dur-small) before:ease-out before:content-['']",
    "hover:border-accent-text hover:before:[clip-path:inset(0_0_0_0)] focus-visible:before:[clip-path:inset(0_0_0_0)]",
  ),
  ghost: "min-h-11 px-1 text-fg [&>span:first-child]:link-draw",
};

/** The classes of a button variant, for buttons built elsewhere (DownloadButton) */
export const buttonClass = (variant: Variant = "primary", className?: string) => cn(base, variants[variant], className);

function Icon({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <span
      aria-hidden
      className="flex size-4.5 items-center justify-center transition-transform duration-(--dur-small) ease-out group-hover/btn:translate-x-[3px] group-focus-visible/btn:translate-x-[3px] [&_svg]:size-4.5 [&_svg]:stroke-2"
    >
      {children}
    </span>
  );
}

type Shared = {
  children: string;
  variant?: Variant;
  icon?: ReactNode;
  className?: string;
};

type ButtonLinkProps = Shared & {
  href: string;
  download?: string | boolean;
  /** Open in a new tab (adds rel="noopener noreferrer"). External links always do. */
  newTab?: boolean;
  /** Screen-reader suffix, e.g. "(PDF, opens download)" */
  srHint?: string;
};

export function ButtonLink({ href, children, variant = "primary", icon, className, download, newTab, srHint }: ButtonLinkProps) {
  const cls = cn(base, variants[variant], className);
  const content = (
    <>
      <span>{children}</span>
      <Icon>{icon}</Icon>
      {srHint && <span className="sr-only"> {srHint}</span>}
    </>
  );

  if (download !== undefined || isExternal(href)) {
    const external = href.startsWith("http") || newTab;
    return (
      <a
        href={href}
        className={cls}
        download={download === true ? "" : download || undefined}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
