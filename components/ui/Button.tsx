import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "outline";

/** Pill, 48px tall. Hover only changes colours (200ms). */
const base = "btn relative whitespace-nowrap select-none disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  /** Filled */
  /** Accent pill, slightly lighter on hover */
  primary:
    "bg-accent text-on-accent hover:bg-[color-mix(in_oklab,var(--accent)_82%,white)] focus-visible:bg-[color-mix(in_oklab,var(--accent)_82%,white)]",
  /** Secondary: 1px outline pill, transparent */
  outline: "border border-line-strong text-fg hover:border-accent-ink hover:bg-surface focus-visible:bg-surface",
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
