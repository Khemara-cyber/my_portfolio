import type { ReactNode } from "react";

/**
 * Scroll-driven hero, in CSS (`.hero-scroll-*` in globals.css): as the next
 * section arrives the name tightens a little and the photo window scales
 * down. CSS scroll timelines run off the main thread, so there is no lag
 * and no JavaScript; browsers without them (and reduced motion) keep the
 * hero still.
 */
export function HeroName({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`hero-scroll-name ${className ?? ""}`}>{children}</div>;
}

/** Wraps the second line of the name: it closes the gap to the first. */
export function HeroTighten({ children }: { children: ReactNode }) {
  return <span className="hero-scroll-tight block">{children}</span>;
}

export function HeroWindowScale({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={`hero-scroll-window ${className ?? ""}`}>{children}</div>;
}
