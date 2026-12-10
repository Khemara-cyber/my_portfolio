import { TransitionLink } from "@/components/ui/TransitionLink";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  return (
    <TransitionLink
      href="/"
      onNavigate={onNavigate}
      className={cn("inline-flex min-h-11 items-center font-display text-[1.75rem] leading-none tracking-[-0.02em]", className)}
    >
      {site.name.short}
      <span className="sr-only">, home</span>
    </TransitionLink>
  );
}
