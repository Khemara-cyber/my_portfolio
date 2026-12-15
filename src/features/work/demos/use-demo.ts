"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Drives a live demo as a sequence of timed steps, played once.
 *
 * - Starts when the demo is on screen and runs only while it stays on
 *   screen and the tab is visible; pausing clears the pending timer, so
 *   nothing runs off-screen. It resumes from the step it paused on.
 * - Stops on the last step and stays there (no loop, no replay).
 * - Reduced motion: never plays and reports the final step (the "finished"
 *   frame), so the demo shows a complete, static screen.
 *
 * `durations[i]` is how long step i holds before the next one (the last
 * value is ignored: the last step holds).
 */
export function useDemo(durations: readonly number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.5 });
  const reduced = useReducedMotion() ?? false;
  const [docVisible, setDocVisible] = useState(true);
  const [step, setStep] = useState(0);

  useEffect(() => {
    const sync = () => setDocVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const last = durations.length - 1;
  const done = step >= last;
  const playing = inView && docVisible && !reduced;

  useEffect(() => {
    if (!playing || done) return;
    const id = window.setTimeout(() => setStep(step + 1), durations[step]);
    return () => window.clearTimeout(id);
  }, [playing, done, step, durations]);

  return { ref, step: reduced ? last : step, playing, reduced };
}

/** Calls `tick` every `ms` while `active`; stops cleanly when paused. */
export function useTicker(active: boolean, ms: number, tick: () => void) {
  const saved = useRef(tick);
  useEffect(() => {
    saved.current = tick;
  });
  useEffect(() => {
    if (!active) return;
    const id = window.setInterval(() => saved.current(), ms);
    return () => window.clearInterval(id);
  }, [active, ms]);
}

/** Shared spring for every moving part of the demos. */
export const SPRING = { type: "spring", stiffness: 300, damping: 30 } as const;
