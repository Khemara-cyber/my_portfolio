import type { ComponentProps, ReactNode } from "react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { cn, isExternal } from "@/lib/utils";

type Variant = "primary" | "outline";

const base =
  "group/btn relative inline-flex min-h-12 items-center justify-center gap-3 rounded-xs px-6 text-label whitespace-nowrap transition-colors duration-200 select-none disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-on-accent hover:bg-fg hover:text-bg",
  outline: "border border-line text-fg hover:border-fg",
};

/**
 * Label that rolls up on hover: the visible copy slides out the top while
 * a duplicate slides in from below. Duplicate is aria-hidden.
 */
function RollingLabel({ children }: { children: string }) {
  return (
    <span className="relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-out group-hover/btn:-translate-y-full motion-reduce:transition-none">
        {children}
      </span>
      <span
        aria-hidden
        className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-out group-hover/btn:translate-y-0 motion-reduce:transition-none"
      >
        {children}
      </span>
    </span>
  );
}

function Icon({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return (
    <span
      aria-hidden
      className="flex size-4 items-center justify-center transition-transform duration-500 ease-out group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 [&_svg]:size-4"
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
  srHint,
}: ButtonLinkProps) {
  const cls = cn(base, variants[variant], className);
  const content = (
    <>
      <RollingLabel>{children}</RollingLabel>
      <Icon>{icon}</Icon>
      {srHint && <span className="sr-only"> {srHint}</span>}
    </>
  );

  if (download !== undefined || isExternal(href)) {
    const external = href.startsWith("http");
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
    <TransitionLink href={href} className={cls}>
      {content}
    </TransitionLink>
  );
}

type ButtonProps = Shared & Omit<ComponentProps<"button">, "children" | "className">;

export function Button({ children, variant = "primary", icon, className, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={cn(base, variants[variant], className)} {...rest}>
      <RollingLabel>{children}</RollingLabel>
      <Icon>{icon}</Icon>
    </button>
  );
}
