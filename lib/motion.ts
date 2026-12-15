/**
 * Motion tokens: the one source of truth for how the site moves.
 * GSAP reads them (with the eases registered as CustomEase under the same
 * names, see lib/gsap.ts), motion/react reads them, and globals.css mirrors
 * them as --dur-* / --ease-* for CSS transitions and View Transitions.
 *
 * Exits run ~30% faster than entrances and use the `exit` ease.
 */

/** Seconds */
export const DUR = {
  micro: 0.15,
  small: 0.25,
  medium: 0.45,
  large: 0.7,
  hero: 1.1,
} as const;

/** Cubic-bézier control points, for motion/react */
export const EASE = {
  /** Default for anything entering */
  out: [0.16, 1, 0.3, 1],
  /** Moves and morphs */
  inOut: [0.65, 0, 0.35, 1],
  /** Leaving */
  exit: [0.4, 0, 1, 1],
} as const;

/** GSAP ease names (CustomEase, registered in lib/gsap.ts) */
export const GSAP_EASE = { out: "out", inOut: "inOut", exit: "exit" } as const;

/** Seconds between items */
export const STAGGER = {
  /** Lists and cards */
  list: 0.04,
  /** Heading lines and words */
  text: 0.07,
} as const;

/** A list item's stagger delay in ms (for the --d of [data-reveal]) */
export const staggerMs = (i: number, each: number = STAGGER.list) => Math.round(i * each * 1000);

/** px of rise for reveals */
export const DIST = {
  small: 12,
  section: 24,
  mobile: 8,
} as const;

/** Exits: 70% of the matching entrance */
export const exit = (d: number) => Math.round(d * 0.7 * 1000) / 1000;

/** motion/react transitions built from the tokens */
export const T = {
  /** Toggles, indicators, the nav dot */
  slide: { duration: DUR.small, ease: EASE.inOut },
  enter: { duration: DUR.medium, ease: EASE.out },
  leave: { duration: exit(DUR.small), ease: EASE.exit },
  /** The one spring on the site: the 404 digits */
  drop: { type: "spring", stiffness: 380, damping: 22, mass: 0.9 },
} as const;

/**
 * Home hero intro (seconds; `at` = when a step starts). One GSAP timeline,
 * about 2.8s on a full load; an in-site return to Home plays the same
 * order in `short` seconds. Tune here.
 */
export const INTRO = {
  ease: "power3.out",
  /** Background only, everything else hidden */
  hold: 0.2,
  /** Each word rises from a mask, blur → sharp (Khmer: by line) */
  name: { at: 0.2, duration: 1.0, stagger: 0.12, yPercent: 100, blur: 8 },
  /** The red light behind the photo */
  glow: { at: 1.0, duration: 1.4, ease: "sine.out" },
  photo: { at: 1.05, duration: 1.1, y: 60, scale: 0.96 },
  /** "Software Engineer": fades in while its letter-spacing settles */
  label: { at: 1.6, duration: 0.7, tracking: "0.3em" },
  tagline: { at: 1.7, duration: 0.7, y: 16, stagger: 0.08 },
  buttons: { at: 2.05, duration: 0.6, y: 12, stagger: 0.1 },
  /** Total length when coming back to Home inside the site */
  short: 1.2,
  /** Speed-up while the visitor scrolls during the intro */
  hurry: 3,
  /** Longest wait for the fonts and the photo before starting */
  waitMax: 0.9,
  /** The pre-paint hiding class is removed after this, whatever happens */
  safety: 3,
  /** Reduced motion: no intro, the final state fades in */
  reducedFade: 0.2,
} as const;
