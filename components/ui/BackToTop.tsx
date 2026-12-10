"use client";

import { ArrowUp } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScroll";
import { cn } from "@/lib/utils";

export function BackToTop({ className }: { className?: string }) {
  const lenis = useLenis();

  return (
    <button
      type="button"
      onClick={() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (lenis.current) lenis.current.scrollTo(0, { duration: 0.8 });
        else window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        // Move keyboard focus back to the top of the page content.
        document.getElementById("content")?.focus({ preventScroll: true });
      }}
      className={cn(
        "group/top inline-flex min-h-11 items-center gap-3 text-label text-muted transition-colors duration-200 hover:text-fg",
        className,
      )}
    >
      Back to top
      <span className="flex size-11 items-center justify-center rounded-xs border border-line transition-colors duration-200 group-hover/top:border-fg">
        <ArrowUp strokeWidth={1.25} className="size-4 transition-transform duration-150 ease-out group-hover/top:-translate-y-0.5" />
      </span>
    </button>
  );
}
