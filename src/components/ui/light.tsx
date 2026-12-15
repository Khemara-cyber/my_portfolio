import { cn } from "@/lib/utils";

/**
 * The spotlight: a soft dark-red light behind a moment on the page. It
 * swells in as it scrolls into view. Decorative (aria-hidden).
 */
export function Light({ className, strong }: { className?: string; strong?: boolean }) {
  return (
    <div
      aria-hidden
      data-reveal="light"
      className={cn(
        "pointer-events-none absolute -z-10 aspect-square rounded-full",
        strong && "light-strong",
        strong
          ? "bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--accent)_55%,transparent),color-mix(in_oklab,var(--accent)_18%,transparent)_55%,transparent)]"
          : "bg-[radial-gradient(closest-side,var(--glow),var(--glow-soft)_55%,transparent)]",
        className,
      )}
    />
  );
}
