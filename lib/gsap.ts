"use client";

/**
 * Single place GSAP plugins are registered. Scenes import from here
 * (and are themselves dynamically imported), so GSAP never lands in the
 * initial bundle of pages that don't use it.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };
