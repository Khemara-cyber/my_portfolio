"use client";

import { useEffect, useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Command, X, Download } from "lucide-react";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { openCommands } from "@/lib/commands";
import { useLenis } from "@/components/providers/SmoothScroll";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cvLink, cvReady, site } from "@/data/site";
import { EASE_IN_OUT, EASE_OUT } from "@/lib/motion";
import { isActive, pad } from "@/lib/utils";

type Props = { open: boolean; onClose: () => void; onNavigate: () => void };

/**
 * Full-screen mobile menu. Locks page scroll, traps focus, closes on Esc.
 * Links rise out of a mask one after another.
 */
export function MobileMenu({ open, onClose, onNavigate }: Props) {
  const pathname = usePathname();
  const t = useTranslations();
  const cv = cvLink(useLocale() as Locale);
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
            aria-label={t("nav.menu")}
            className="fixed inset-0 z-(--z-nav) flex flex-col overflow-hidden bg-bg lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.35, ease: EASE_IN_OUT }}
          >
            <div aria-hidden className="glow absolute -top-1/4 -right-1/3 aspect-square w-[130vw]" />
            <div className="relative flex h-16 items-center justify-between px-7 pt-3 md:px-9 md:pt-4">
              <span className="text-label text-muted">{t("nav.menu")}</span>
              <button
                type="button"
                onClick={onClose}
                className="btn min-h-11 gap-2 border border-line-strong px-5 text-fg"
              >
                {t("nav.close")}
                <X strokeWidth={1.75} className="size-4.5" aria-hidden />
              </button>
            </div>

            <nav
              aria-label={t("nav.mobile")}
              className="shell relative flex flex-1 flex-col justify-center"
            >
              <ul className="flex flex-col [perspective:900px]">
                {[{ key: "home", href: "/" } as const, ...site.nav].map((item, i) => (
                  <li
                    key={item.href}
                    className="border-b border-line first:border-t"
                  >
                    <motion.div
                      style={{ transformOrigin: "50% 100%" }}
                      initial={{ rotateX: -80, opacity: 0, y: 20 }}
                      animate={{ rotateX: 0, opacity: 1, y: 0 }}
                      exit={{
                        rotateX: -60,
                        opacity: 0,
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
                        <span className="text-section transition-colors duration-200 group-aria-[current=page]/m:text-accent-ink">
                          {t(`common.${item.key}`)}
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
              className="shell relative flex flex-col gap-6 pb-8"
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { delay: 0.15, duration: 0.3 },
              }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              <div className="flex items-center justify-between border-t border-line pt-4">
                <button
                  type="button"
                  onClick={() => {
                    onNavigate();
                    openCommands();
                  }}
                  className="inline-flex min-h-11 items-center gap-2 text-ui text-muted transition-colors duration-150 hover:text-fg"
                >
                  <Command aria-hidden strokeWidth={1.5} className="size-4.5" />
                  {t("nav.commands")}
                </button>
                <ThemeToggle />
              </div>
              <LanguageSwitcher place="menu" className="self-start" />
              {cvReady && (
                <a
                  {...cv}
                  className="btn w-full bg-accent text-on-accent shadow-[0_10px_30px_-10px_var(--accent)]"
                >
                  {t("common.resume")} <Download aria-hidden strokeWidth={1.5} className="size-4" />
                  <span className="sr-only">{t("common.resumeHint")}</span>
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
