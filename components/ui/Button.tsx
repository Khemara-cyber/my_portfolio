import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost";

/** Pill, 50px tall. Hover lifts 2px with a coloured shadow; press sinks (250ms). */
const base = "btn group/btn select-none disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  /** Coral: the main action on a screen */
  primary:
    "bg-accent text-on-accent shadow-[0_10px_30px_-10px_var(--accent)] hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-10px_var(--accent)]",
  /** Solid sand: a strong secondary */
  outline: "bg-sand text-on-sand hover:-translate-y-0.5 hover:bg-[color-mix(in_oklab,var(--sand)_88%,white)]",
  /** Glass outline, flat on the page */
  ghost: "border border-line-strong bg-[color-mix(in_oklab,var(--surface)_40%,transparent)] text-fg backdrop-blur-md hover:border-accent hover:text-accent-ink",
};

function Icon({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <span aria-hidden className="flex size-4.5 items-center justify-center transition-transform duration-250 ease-out group-hover/btn:translate-x-0.5 [&_svg]:size-4.5 [&_svg]:stroke-2">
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
