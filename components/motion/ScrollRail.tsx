"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * Vertical hairline with an accent fill that follows reading progress
 * through its parent list. Scroll-linked (not time-based), transform only.
 */
export function ScrollRail({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });

  return (
    <div ref={ref} aria-hidden className={cn("w-px bg-line", className)}>
      <motion.div
        className="h-full w-full origin-top bg-accent"
        style={{ scaleY: reduced ? 1 : scrollYProgress }}
      />
    </div>
  );
}
