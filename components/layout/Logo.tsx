import { TransitionLink } from "@/components/ui/TransitionLink";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <TransitionLink
      href="/"
      onNavigate={onNavigate}
      className={cn("group/logo inline-flex min-h-11 items-center gap-1.5", className)}
    >
      <span className="font-display text-[1.75rem] leading-none tracking-[-0.02em]">{site.name.short}</span>
      <span className="sr-only">, home</span>
      <sup aria-hidden className="text-label -translate-y-1.5 text-[0.625rem] text-muted transition-colors duration-200 group-hover/logo:text-accent-ink">
        {site.location.countryCode}
      </sup>
    </TransitionLink>
  );
}
