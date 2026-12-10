"use client";

import {
  createContext,
  useContext,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { animate } from "motion/react";
import { resetScroll, useLenis } from "@/components/providers/SmoothScroll";
import { KhmerMotif } from "@/components/ui/KhmerOrnament";
import { PAGE_ENTER_EVENT } from "@/lib/events";
import { DURATION, EASE_IN_OUT } from "@/lib/motion";

type TransitionContextValue = { navigate: (href: string) => void };

const TransitionContext = createContext<TransitionContextValue | null>(null);

export function usePageTransition() {
  const ctx = useContext(TransitionContext);
  if (!ctx) throw new Error("usePageTransition must be used inside <PageTransition>");
  return ctx;
}


/**
 * Overlay wipe between routes:
 * 1. cover  — panel slides up from the bottom (0.5s)
 * 2. push   — router navigates while the screen is covered (no flash)
 * 3. reveal — scroll resets to top, panel exits through the top (0.6s)
 *
 * Browser back/forward skip the wipe and keep native scroll restoration.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const lenis = useLenis();
  const overlayRef = useRef<HTMLDivElement>(null);
  const pendingPath = useRef<string | null>(null);
  const busy = useRef(false);
  const fallback = useRef<number>(0);
  const [destination, setDestination] = useState("");

  const reveal = async () => {
    window.clearTimeout(fallback.current);
    resetScroll(lenis.current);
    lenis.current?.start();
    // Let the new page lay out before scenes measure it.
    requestAnimationFrame(() => window.dispatchEvent(new Event(PAGE_ENTER_EVENT)));

    const el = overlayRef.current;
    if (el && el.dataset.state === "covered") {
      el.dataset.state = "revealing";
      await animate(
        el,
        { transform: ["translateY(0%)", "translateY(-100%)"] },
        { duration: DURATION.transitionOut, ease: EASE_IN_OUT, delay: 0.05 },
      );
      el.style.transform = "translateY(100%)";
      el.dataset.state = "idle";
    }
    busy.current = false;
  };

  const navigate = async (href: string) => {
    const target = new URL(href, window.location.href);
    if (target.pathname === window.location.pathname) {
      if (target.hash) return;
      if (lenis.current) lenis.current.scrollTo(0);
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (busy.current) return;
    busy.current = true;
    pendingPath.current = target.pathname;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = overlayRef.current;
    if (!reduced && el) {
      setDestination(target.pathname);
      lenis.current?.stop();
      el.dataset.state = "covering";
      await animate(
        el,
        { transform: ["translateY(100%)", "translateY(0%)"] },
        { duration: DURATION.transitionIn, ease: EASE_IN_OUT },
      );
      el.dataset.state = "covered";
    }

    router.push(target.pathname + target.search + target.hash, { scroll: false });
    // Never leave the screen covered if navigation stalls or fails.
    fallback.current = window.setTimeout(() => {
      pendingPath.current = null;
      void reveal();
    }, 4000);
  };

  // The new route has committed: uncover it.
  const onRouteCommitted = useEffectEvent((path: string) => {
    if (pendingPath.current !== path) return;
    pendingPath.current = null;
    void reveal();
  });

  useEffect(() => {
    onRouteCommitted(pathname);
  }, [pathname]);

  useEffect(() => () => window.clearTimeout(fallback.current), []);

  return (
    <TransitionContext value={{ navigate }}>
      {children}
      <div
        ref={overlayRef}
        data-state="idle"
        aria-hidden
        className="pointer-events-none fixed inset-0 z-(--z-transition) flex flex-col items-center justify-center gap-6 bg-surface text-fg will-change-transform data-[state=idle]:invisible"
        style={{ transform: "translateY(100%)" }}
      >
        <KhmerMotif size="h-auto w-48" className="text-accent" />
        <span className="text-label text-muted">→ {destination || "/"}</span>
      </div>
    </TransitionContext>
  );
}
