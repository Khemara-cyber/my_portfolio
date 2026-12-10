/**
 * Window event names shared by client components and inline scripts.
 * Plain module (no "use client") so server code can inline the strings.
 */

/** New route visible and scroll reset (or preloader gone): re-measure scenes. */
export const PAGE_ENTER_EVENT = "page:enter";

/** Preloader is opening: hero reveal begins. */
export const INTRO_EVENT = "intro:play";
