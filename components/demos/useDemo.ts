"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";

/**
 * Drives a live demo as a loop of timed steps.
 *
 * - Plays only while the demo is on screen and the tab is visible; pausing
 *   clears the pending timer, so nothing runs off-screen.
 * - Resumes from the step it paused on.
 * - Reduced motion: never plays and reports the final step (the "finished"
 *   frame), so the demo shows a complete, static screen.
 *
 * `durations[i]` is how long step i holds before the next one.
 */
export function useDemo(durations: readonly number[]) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion() ?? false;
  const [docVisible, setDocVisible] = useState(true);
  const [step, setStep] = useState(0);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const sync = () => setDocVisible(document.visibilityState === "visible");
    document.addEventListener("visibilitychange", sync);
    return () => document.removeEventListener("visibilitychange", sync);
  }, []);

  const playing = inView && docVisible && !reduced;
  const last = durations.length - 1;

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      if (step >= last) {
        setCycle((c) => c + 1);
        setStep(0);
      } else {
        setStep(step + 1);
      }
    }, durations[step]);
    return () => window.clearTimeout(id);
  }, [playing, step, durations, last]);

  return { ref, step: reduced ? last : step, cycle, playing, reduced };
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
