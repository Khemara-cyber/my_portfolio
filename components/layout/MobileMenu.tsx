"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ArrowUpRight, X } from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScroll";
import { LocalTime } from "@/components/ui/LocalTime";
import Link from "next/link";
import { activeSocials, cvLinkProps, cvReady, site } from "@/data/site";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";
import { isActive, pad } from "@/lib/utils";

type Props = { open: boolean; onClose: () => void; onNavigate: () => void };

/**
 * Full-screen mobile menu. Locks page scroll, traps focus, closes on Esc.
 * Links rise out of a mask one after another.
 */
export function MobileMenu({ open, onClose, onNavigate }: Props) {
  const pathname = usePathname();
  const lenis = useLenis();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    const smooth = lenis.current;
    smooth?.stop();

    const panel = panelRef.current;
    // Focus the first link once the panel has mounted.
    const focusId = requestAnimationFrame(() =>
      panel?.querySelector<HTMLElement>("a, button")?.focus(),
    );

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel) return;
      const items = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"),
      );
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(focusId);
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prevOverflow;
      smooth?.start();
    };
  }, [open, onClose, lenis]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-(--z-nav) flex flex-col bg-bg md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.35, ease: EASE_IN_OUT }}
          >
            <div className="shell flex h-(--nav-h) items-center justify-between">
              <span className="text-label text-muted">Menu</span>
              <button
                type="button"
                onClick={onClose}
                className="flex min-h-11 min-w-11 items-center justify-end gap-2 text-label"
              >
                Close
                <X strokeWidth={1.25} className="size-5" aria-hidden />
              </button>
            </div>

            <nav
              aria-label="Mobile"
              className="shell flex flex-1 flex-col justify-center"
            >
              <ul className="flex flex-col">
                {[{ label: "Home", href: "/" }, ...site.nav].map((item, i) => (
                  <li
                    key={item.href}
                    className="overflow-hidden border-b border-line first:border-t"
                  >
                    <motion.div
                      initial={{ y: "110%" }}
                      animate={{ y: "0%" }}
                      exit={{
                        y: "110%",
                        transition: { duration: 0.2, ease: EASE_IN_OUT },
                      }}
                      transition={{
                        duration: 0.4,
                        ease: EASE_OUT,
                        delay: 0.05 + i * 0.03,
                      }}
                    >
                      <Link
                        href={item.href}
                        onNavigate={onNavigate}
                        aria-current={
                          isActive(pathname, item.href) ? "page" : undefined
                        }
                        className="group/m flex items-baseline justify-between gap-4 py-4"
                      >
                        <span className="text-h1 transition-colors duration-200 group-aria-[current=page]/m:text-accent-ink">
                          {item.label}
                        </span>
                        <span aria-hidden className="text-label text-muted">
                          {pad(i)}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>
            </nav>

            <motion.div
              className="shell flex flex-col gap-6 pb-8"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { delay: 0.15, duration: 0.3 },
              }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              <div className="flex flex-wrap gap-x-6 gap-y-2">
                {activeSocials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1 text-label"
                  >
                    {s.label}
                    <ArrowUpRight
                      strokeWidth={1.25}
                      className="size-3.5"
                      aria-hidden
                    />
                  </a>
                ))}
              </div>
              <p className="text-label text-muted">
                {site.location.city}, {site.location.countryCode} ·{" "}
                <LocalTime withZone={false} />
              </p>
              {cvReady && (
                <a
                  {...cvLinkProps}
                  className="flex min-h-12 w-full items-center justify-center gap-2 border border-muted text-[0.9375rem] text-fg transition-colors duration-150 hover:border-accent-ink hover:text-accent-ink focus-visible:border-accent-ink focus-visible:text-accent-ink"
                >
                  Résumé <span aria-hidden>↓</span>
                  <span className="sr-only">(PDF, opens in a new tab)</span>
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
