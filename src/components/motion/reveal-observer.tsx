"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { DUR } from "@/lib/motion";

/**
 * The site's scroll motion for server-rendered markup, configured with
 * data attributes (server components need no client code). Text, labels,
 * chips and list items do not animate: only images, a few groups and each
 * page's signature moment do, and on desktop they move WITH the scroll
 * (scrubbed) rather than playing on a timer.
 *
 *   [data-reveal="fade"]         a group appears together: one 150ms
 *                                opacity fade, no movement
 *   [data-reveal="image"]        clip-path opens from the bottom while the
 *                                content settles 1.06 → 1. Desktop: scrubbed,
 *                                done when the image is ~40% up the screen;
 *                                phones: once, 0.5s
 *   [data-reveal="image-mobile"] the same, phones only (Home's project
 *                                frames, which arrive by the card stack on
 *                                desktop)
 *   [data-reveal="light"]        a spotlight grows with the scroll (desktop)
 *   [data-scale-scrub]           scales 0.92 → 1 as its section enters
 *                                (desktop, scrubbed)
 *   [data-scrub]                 its .sw words go from muted to full
 *                                (desktop, scrubbed)
 *   [data-line="y"]+[data-scrub-line]  a rail drawn by the scroll through
 *                                the closest [data-rail] (desktop)
 *   [data-pop]                   scale 0 → 1 as the rail reaches it (desktop)
 *   [data-wave]                  its [data-col] cells fill in a diagonal
 *                                wave, once (~600ms)
 *   [data-rise-scrub]            rises from below as it enters, fully
 *                                risen at the end of the page (desktop)
 *
 * Desktop means ≥1024px: pins and scrubs never run on phones or tablets,
 * where these elements are simply visible (images still clip in, once).
 * Hidden states are set here, by JavaScript, never by CSS: without JS
 * everything is visible. On first load, what's already on screen is left
 * alone; what's below is prepared as it nears the screen (after hydration,
 * so React never sees a changed attribute). Reduced motion: nothing moves.
 */
export function RevealObserver() {
  const pathname = usePathname();
  /** Set once GSAP has loaded: tidies up after a page change */
  const sweep = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let alive = true;
    let cleanup = () => {};

    import("@/lib/gsap").then(({ gsap, ScrollTrigger }) => {
      if (!alive) return;
      const seen = new WeakSet<Element>();
      type Item = { kill: () => void; revert?: () => unknown };
      const owned = new Map<Element, Item[]>();
      const desktop = () => matchMedia("(min-width: 1024px)").matches;
      const track = (el: Element, ...items: Item[]) => owned.set(el, [...(owned.get(el) ?? []), ...items]);
      /** Scrubbed while the element enters: from 15% into the screen until ~40% up it */
      const enter = (el: Element) => ({ trigger: el, start: "top 85%", end: "top 60%", scrub: 0.8 });

      /**
       * Plays once, when el is 15% into the screen. Measured live by an
       * IntersectionObserver, not a ScrollTrigger: after a client
       * navigation the new page is added while the old one is still there
       * (the View Transition), so a start position measured then would be
       * a page too low and never reached.
       */
      const once = (el: Element, play: () => gsap.core.Animation) => {
        const io = new IntersectionObserver(
          (entries) => {
            if (!entries.some((e) => e.isIntersecting)) return;
            io.disconnect();
            play();
          },
          { rootMargin: "0px 0px -15% 0px" },
        );
        io.observe(el);
        track(el, { kill: () => io.disconnect() });
      };

      const setup = (el: HTMLElement) => {
        const kind = el.dataset.reveal;

        if (el.hasAttribute("data-wave")) {
          const cols = [...el.querySelectorAll<HTMLElement>("[data-col]")];
          const cells = cols.flatMap((c, x) => [...c.children].map((cell, y) => ({ cell, at: (x + y * 0.6) / (cols.length + 4) })));
          const targets = cells.map((c) => c.cell);
          gsap.set(targets, { opacity: 0, scale: 0.6 });
          return once(el, () => gsap.to(targets, { opacity: 1, scale: 1, duration: DUR.small, ease: "out", delay: (i: number) => cells[i].at * 0.6 }));
        }
        if (kind === "fade") {
          gsap.set(el, { opacity: 0 });
          return once(el, () => gsap.to(el, { opacity: 1, duration: DUR.micro, ease: "none", clearProps: "opacity" }));
        }
        if (kind === "image" || kind === "image-mobile") {
          if (kind === "image-mobile" && desktop()) return;
          const inner = el.firstElementChild;
          const radius = getComputedStyle(el).borderRadius;
          const from = { clipPath: `inset(100% 0% 0% 0% round ${radius})` };
          const to = { clipPath: `inset(0% 0% 0% 0% round ${radius})` };
          if (desktop()) {
            const tl = gsap.timeline({ scrollTrigger: enter(el) });
            tl.fromTo(el, from, { ...to, ease: "none" }, 0);
            if (inner) tl.fromTo(inner, { scale: 1.06 }, { scale: 1, ease: "none" }, 0);
            return track(el, tl.scrollTrigger!, tl);
          }
          gsap.set(el, from);
          if (inner) gsap.set(inner, { scale: 1.06 });
          return once(el, () =>
            gsap
              .timeline({ onComplete: () => void gsap.set([el, inner], { clearProps: "clipPath,scale,transform" }) })
              .to(el, { ...to, duration: 0.5, ease: "out" }, 0)
              .to(inner, { scale: 1, duration: 0.5, ease: "out" }, 0),
          );
        }

        // Everything below follows the scroll, on desktop only
        if (!desktop()) return;

        if (el.hasAttribute("data-scrub")) {
          const tw = gsap.fromTo(el.querySelectorAll(".sw"), { opacity: 0.28 }, { opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 40%", scrub: true } });
          return track(el, tw.scrollTrigger!, tw);
        }
        if (el.hasAttribute("data-scrub-line")) {
          const rail = el.closest("[data-rail]") ?? el;
          const tw = gsap.fromTo(el, { scaleY: 0, transformOrigin: "50% 0%" }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: rail, start: "top 60%", end: "bottom 60%", scrub: true } });
          return track(el, tw.scrollTrigger!, tw);
        }
        if (el.hasAttribute("data-pop")) {
          gsap.set(el, { scale: 0 });
          const st = ScrollTrigger.create({ trigger: el, start: "top 60%", once: true, onEnter: () => void gsap.to(el, { scale: 1, duration: DUR.small, ease: "out" }) });
          return track(el, st);
        }
        if (el.hasAttribute("data-rise-scrub")) {
          const tw = gsap.fromTo(el, { yPercent: 35, opacity: 0.2 }, { yPercent: 0, opacity: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "max", scrub: true } });
          return track(el, tw.scrollTrigger!, tw);
        }
        if (el.hasAttribute("data-scale-scrub")) {
          const section = el.closest("section") ?? el;
          const tw = gsap.fromTo(el, { scale: 0.92 }, { scale: 1, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "top 40%", scrub: 0.8 } });
          return track(el, tw.scrollTrigger!, tw);
        }
        if (kind === "light") {
          const section = el.closest("section") ?? el;
          const tw = gsap.fromTo(el, { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "top 40%", scrub: 0.8 } });
          return track(el, tw.scrollTrigger!, tw);
        }
      };

      const SELECTOR = "[data-reveal], [data-scrub], [data-scrub-line], [data-pop], [data-wave], [data-rise-scrub], [data-scale-scrub]";
      const visible = (el: Element) => {
        const r = el.getBoundingClientRect();
        return r.top < innerHeight && r.bottom > 0;
      };

      // First load: what's on screen stays; the rest is prepared as it
      // comes within a screen of the viewport (after hydration).
      // Never touch markup React hasn't hydrated yet (a streamed-in part of
      // the page, or a slow device): that's a hydration mismatch. React
      // marks a hydrated node with its fiber; until then, check back.
      const hydrated = (el: Element) => Object.keys(el).some((k) => k.startsWith("__reactFiber$"));
      const whenHydrated = (el: HTMLElement, tries = 0) => {
        if (!alive) return;
        if (hydrated(el) || tries > 50) {
          setup(el);
          ScrollTrigger.refresh();
        } else window.setTimeout(() => whenHydrated(el, tries + 1), 100);
      };

      const lazy = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            lazy.unobserve(e.target);
            whenHydrated(e.target as HTMLElement);
          }
        },
        { rootMargin: "0px 0px 100% 0px" },
      );
      const first = (el: Element) => {
        if (seen.has(el)) return;
        seen.add(el);
        // Scrubbed effects and lines are fine to set up in view: they draw
        // from where the scroll is.
        const scrubbed = el.matches("[data-scrub], [data-scrub-line], [data-rise-scrub], [data-scale-scrub], [data-reveal='light']");
        if (visible(el) && !scrubbed) return;
        lazy.observe(el);
      };
      // A page arriving later (client navigation): set up as it comes
      // within a screen, the same as on a first load, so the number of
      // triggers alive never depends on how you got to a page
      const later = (el: Element) => {
        if (seen.has(el)) return;
        seen.add(el);
        lazy.observe(el);
      };

      /**
       * A page that left, or that Next.js keeps hidden for a quick return:
       * its triggers go, and every hidden opening state set here is cleared,
       * so nothing it leaves behind is invisible. If the page shows again,
       * its reveals are set up afresh.
       */
      const retire = (el: Element) => {
        owned.get(el)?.forEach((i) => {
          i.revert?.();
          i.kill();
        });
        owned.delete(el);
        seen.delete(el);
        lazy.unobserve(el);
        const touched = [el, el.firstElementChild, ...el.querySelectorAll(".sw, [data-col] > *")].filter((x): x is Element => !!x);
        gsap.killTweensOf(touched);
        gsap.set(touched, { clearProps: "opacity,transform,clipPath,scale" });
      };

      const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
      idle(() => alive && document.querySelectorAll(SELECTOR).forEach(first), { timeout: 1200 });

      // Re-measure only when it matters: a reveal arrived, or one left and
      // its triggers were killed. Never for other DOM changes (a demo
      // typing, React re-rendering) and never for ScrollTrigger's own pin
      // wrappers: refresh() moves those nodes itself, and reacting to that
      // would refresh again, every frame, forever. At most once a frame.
      let queued = 0;
      const refreshSoon = () => {
        if (queued) return;
        queued = requestAnimationFrame(() => {
          queued = 0;
          ScrollTrigger.refresh();
        });
      };
      const pinWrapper = (n: Node) => n instanceof Element && n.classList.contains("pin-spacer");
      const mo = new MutationObserver((records) => {
        let changed = false;
        let removed = false;
        for (const r of records) {
          if (pinWrapper(r.target)) continue;
          r.addedNodes.forEach((n) => {
            if (!(n instanceof Element) || pinWrapper(n)) return;
            const found = [...(n.matches(SELECTOR) ? [n] : []), ...n.querySelectorAll(SELECTOR)].filter((el) => !seen.has(el));
            found.forEach(later);
            if (found.length) changed = true;
          });
          r.removedNodes.forEach((n) => {
            if (n instanceof Element && !pinWrapper(n)) removed = true;
          });
        }
        if (removed) {
          // A page left: its triggers go with it (no leftover pins or scrubs)
          for (const el of [...owned.keys()]) {
            if (el.isConnected) continue;
            retire(el);
            changed = true;
          }
        }
        if (changed) refreshSoon();
      });
      mo.observe(document.body, { childList: true, subtree: true });

      // After a page change: retire what's no longer shown (gone, or kept
      // hidden by Next.js), set up what's now shown (a kept page showing
      // again is not a DOM insertion, so the observer above misses it)
      sweep.current = () => {
        if (!alive) return;
        // Also what's more than a screen away (the footer, kept by the
        // layout): set up again as it's approached, so what's alive depends
        // only on the page and where you are on it, never on the way there
        const far = (el: Element) => {
          const r = el.getBoundingClientRect();
          return r.top > innerHeight * 2 || r.bottom < -innerHeight;
        };
        for (const el of [...owned.keys()]) if (!el.isConnected || !el.checkVisibility() || far(el)) retire(el);
        document.querySelectorAll(SELECTOR).forEach((el) => el.checkVisibility() && later(el));
        refreshSoon();
      };

      cleanup = () => {
        sweep.current = null;
        cancelAnimationFrame(queued);
        mo.disconnect();
        lazy.disconnect();
        owned.forEach((items) => items.forEach((i) => i.kill()));
      };
    });

    return () => {
      alive = false;
      cleanup();
    };
  }, []);

  // Twice: once the new page is in, and once the old one has finished
  // leaving (the View Transition keeps it a moment)
  useEffect(() => {
    const a = requestAnimationFrame(() => sweep.current?.());
    const b = window.setTimeout(() => sweep.current?.(), 800);
    return () => {
      cancelAnimationFrame(a);
      window.clearTimeout(b);
    };
  }, [pathname]);
  return null;
}
