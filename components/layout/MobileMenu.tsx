"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowDown, ArrowUpRight, X } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { activeSocials, cvReady, site } from "@/data/site";
import { EASE_OUT } from "@/lib/motion";
import { isActive } from "@/lib/utils";

type Props = { open: boolean; onClose: () => void; onNavigate: () => void };

/**
 * Full-screen mobile menu. Locks page scroll, traps focus, closes on Esc.
 * Fades in over 200ms; nothing else moves.
 */
export function MobileMenu({ open, onClose, onNavigate }: Props) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    const panel = panelRef.current;
    // Focus the first link once the panel has mounted.
    const focusId = requestAnimationFrame(() => panel?.querySelector<HTMLElement>("a, button")?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel) return;
      const items = Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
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
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-(--z-nav) flex flex-col bg-bg md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: EASE_OUT }}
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

          <nav aria-label="Mobile" className="shell flex flex-1 flex-col justify-center">
            <ul className="flex flex-col">
              {[{ label: "Home", href: "/" }, ...site.nav].map((item) => (
                <li key={item.href} className="border-b border-line first:border-t">
                  <TransitionLink
                    href={item.href}
                    onNavigate={onNavigate}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="block py-3 text-h2 transition-colors duration-150 hover:text-accent-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-[1.5px] aria-[current=page]:underline-offset-[0.25em]"
                  >
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="shell pb-8">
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
                  <ArrowUpRight strokeWidth={1.25} className="size-3.5" aria-hidden />
                </a>
              ))}
              {cvReady && (
                <a href={site.cv.href} download={site.cv.fileName} className="inline-flex min-h-11 items-center gap-1 text-label">
                  Résumé
                  <ArrowDown strokeWidth={1.25} className="size-3.5" aria-hidden />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
