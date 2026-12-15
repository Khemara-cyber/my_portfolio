import { INTRO } from "@/lib/motion";

/** The class on <html> that hides the hero intro's parts until it starts */
export const INTRO_CLASS = "hero-intro";

/**
 * Runs in <head>, before first paint, on a full load of Home only (the
 * path test; in-site navigation never runs it): hides the intro's parts, starts at the top of the page
 * (no scroll restoring mid-hero), and lets everything show after
 * INTRO.safety seconds whatever happens. Without JavaScript nothing is
 * hidden.
 */
export const heroIntroScript = `(function(){try{if(!/^\\/(en|km)\\/?$/.test(location.pathname))return;var d=document.documentElement;d.classList.add("${INTRO_CLASS}");if("scrollRestoration" in history)history.scrollRestoration="manual";window.scrollTo(0,0);setTimeout(function(){if(d.classList.contains("${INTRO_CLASS}")){d.classList.remove("${INTRO_CLASS}");d.dataset.heroIntro="skip"}},${INTRO.safety * 1000})}catch(e){}})()`;
