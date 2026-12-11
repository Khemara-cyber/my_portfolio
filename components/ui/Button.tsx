import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "outline";

/** 48px tall, 24px side padding, 2px radius. Hover only changes colours (150ms). */
const base =
  "relative inline-flex h-12 items-center justify-center gap-3 rounded-xs px-6 whitespace-nowrap text-label transition-colors duration-150 select-none disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  /** Filled */
  primary: "bg-accent text-on-accent hover:bg-fg hover:text-bg focus-visible:bg-fg focus-visible:text-bg",
  /** Secondary: 1px outline */
  outline: "border border-muted/50 text-fg hover:border-fg hover:bg-surface focus-visible:border-fg focus-visible:bg-surface",
};

function Icon({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <span aria-hidden className="flex size-4.5 items-center justify-center [&_svg]:size-4.5 [&_svg]:stroke-[1.5]">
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

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  className,
  download,
  newTab,
  srHint,
}: ButtonLinkProps) {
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

type ButtonProps = Shared & Omit<ComponentProps<"button">, "children" | "className">;

export function Button({ children, variant = "primary", icon, className, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={cn(base, variants[variant], className)} {...rest}>
      <span>{children}</span>
      <Icon>{icon}</Icon>
    </button>
  );
}
