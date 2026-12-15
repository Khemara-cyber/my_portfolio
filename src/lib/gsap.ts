"use client";

/**
 * The one place GSAP's core plugins are registered, with the site's eases
 * (lib/motion.ts) as CustomEase under the same names: "out", "inOut",
 * "exit". Heavier plugins load only where they're used:
 * SplitText (lib/gsap-split.ts, headings) and DrawSVG (the Stack diagram).
 */
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { DUR, EASE } from "@/lib/motion";

const bezier = ([a, b, c, d]: readonly number[]) => `M0,0 C${a},${b} ${c},${d} 1,1`;

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP);
  CustomEase.create("out", bezier(EASE.out));
  CustomEase.create("inOut", bezier(EASE.inOut));
  CustomEase.create("exit", bezier(EASE.exit));
  gsap.defaults({ ease: "out", duration: DUR.medium });
  // Lenis drives scrolling from GSAP's ticker: no catch-up jumps
  gsap.ticker.lagSmoothing(0);
  // Performance checks only (a build made with NEXT_PUBLIC_PERF_PROBE=1):
  // lets a test count live ScrollTriggers. Compiled away otherwise.
  if (process.env.NEXT_PUBLIC_PERF_PROBE === "1") Object.assign(window, { __perf: { gsap, ScrollTrigger } });
}

/** True with prefers-reduced-motion */
export const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Phones: shorter distances, no pins (except the hero) */
export const isMobile = () => typeof window !== "undefined" && window.innerWidth < 768;

export { gsap, ScrollTrigger, useGSAP };
