/**
 * Motion tokens shared by motion/react and GSAP, so the whole site moves
 * with one personality. Mirrors --dur-* and --ease-* in globals.css.
 * Exits run at ~70% of the matching entrance.
 */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN = [0.7, 0, 0.84, 0] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/** GSAP equivalents (CustomEase-free approximations). */
export const GSAP_EASE_OUT = "expo.out";
export const GSAP_EASE_IN = "expo.in";
export const GSAP_EASE_IN_OUT = "power3.inOut";

/** Seconds: micro 150 · fast 200 · ui 300 · slow 500. */
export const DURATION = {
  micro: 0.15,
  fast: 0.2,
  ui: 0.3,
  slow: 0.5,
} as const;

/** Springs: `snappy` for toggles and indicators, `soft` for panels and cards. */
export const SPRING = {
  snappy: { type: "spring", stiffness: 400, damping: 32, mass: 0.8 },
  soft: { type: "spring", stiffness: 260, damping: 30 },
} as const;
