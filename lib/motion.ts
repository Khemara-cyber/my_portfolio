/**
 * Motion constants shared by Motion (motion/react) and GSAP.
 * Keep in sync with --ease-out / --dur-* in globals.css.
 */
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;

export const DURATION = {
  micro: 0.15,
  reveal: 0.4,
} as const;
