/**
 * Motion constants shared by Motion (motion/react) and GSAP so the whole
 * site moves with one personality. Keep in sync with --ease-* in globals.css.
 */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

/** GSAP equivalents (CustomEase-free approximations). */
export const GSAP_EASE_OUT = "expo.out";
export const GSAP_EASE_IN_OUT = "power3.inOut";

/** Seconds. Hovers 150ms, reveals 300–500ms. A new page fades in over 200ms (`.page-enter` in globals.css). */
export const DURATION = {
  micro: 0.15,
  ui: 0.4,
} as const;
