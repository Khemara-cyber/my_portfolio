import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { cn } from "@/lib/utils";

/** Inline text link: underline draws in, arrow nudges up-right. */
export function ArrowLink({ href, children, className }: { href: string; children: string; className?: string }) {
  return (
    <TransitionLink href={href} className={cn("group/al inline-flex min-h-11 items-center gap-2", className)}>
      <span className="link-draw">{children}</span>
      <ArrowUpRight
        aria-hidden
        strokeWidth={1.25}
        className="size-4 text-accent-ink transition-transform duration-500 ease-out group-hover/al:translate-x-0.5 group-hover/al:-translate-y-0.5"
      />
    </TransitionLink>
  );
}
