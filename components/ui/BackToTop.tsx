"use client";

import { cn } from "@/lib/utils";

export function BackToTop({ className }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        // Move keyboard focus back to the top of the page content.
        document.getElementById("content")?.focus({ preventScroll: true });
      }}
      className={cn("u-link inline-flex min-h-11 items-center", className)}
    >
      Back to top
    </button>
  );
}
