import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "outline" | "quiet";
type Size = "md" | "sm";

const base =
  "relative inline-flex items-center justify-center rounded-xs whitespace-nowrap transition-colors duration-150 select-none disabled:pointer-events-none disabled:opacity-50";

const sizes: Record<Size, string> = {
  md: "min-h-12 gap-3 px-6 text-label",
  /** Matches the nav links: same sans text, 40px tall */
  sm: "min-h-10 gap-2 px-4 text-sm",
};

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-fg hover:text-bg focus-visible:bg-fg focus-visible:text-bg",
  outline: "border border-muted/50 text-fg hover:border-fg hover:bg-surface focus-visible:border-fg focus-visible:bg-surface",
  /** Neutral line at rest; the accent only on hover and keyboard focus */
  quiet:
    "border border-line text-fg hover:border-accent-ink hover:text-accent-ink focus-visible:border-accent-ink focus-visible:text-accent-ink",
};

function Icon({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <span aria-hidden className="flex size-4 items-center justify-center [&_svg]:size-4">
      {children}
    </span>
  );
}

type Shared = {
  children: string;
  variant?: Variant;
  size?: Size;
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

export function ButtonLink({
  href,
  children,
  variant = "primary",
  size = "md",
  icon,
  className,
  download,
  newTab,
  srHint,
}: ButtonLinkProps) {
  const cls = cn(base, sizes[size], variants[variant], className);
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

type ButtonProps = Shared & Omit<ComponentProps<"button">, "children" | "className">;

export function Button({ children, variant = "primary", size = "md", icon, className, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={cn(base, sizes[size], variants[variant], className)} {...rest}>
      <span>{children}</span>
      <Icon>{icon}</Icon>
    </button>
  );
}
