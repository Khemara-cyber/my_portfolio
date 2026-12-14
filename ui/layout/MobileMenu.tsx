"use client";

import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { site } from "@/data/site";
import { Link, usePathname } from "@/i18n/navigation";
import { openCommands } from "@/lib/commands";
import { EASE_IN, EASE_OUT } from "@/lib/motion";
import { cn, isActive, pad } from "@/lib/utils";
import { LanguageSwitcher } from "@/ui/layout/LanguageSwitcher";
import { ThemeToggle } from "@/ui/layout/ThemeToggle";
import { useLenis } from "@/ui/providers/SmoothScroll";

type Props = {
  open: boolean;
  /** The header's menu button (the X): part of the focus trap */
  toggleRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onNavigate: () => void;
};

const word = {
  hidden: { opacity: 0, y: 28, filter: "blur(12px)" },
  shown: (i: number) => ({ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.7, ease: EASE_OUT, delay: 0.08 + i * 0.05 } }),
  gone: { opacity: 0, transition: { duration: 0.18, ease: EASE_IN } },
};

/**
 * Full-screen phone menu under the header. The screen goes black, a red
 * light rises at the bottom and the pages resolve one by one, blur to
 * sharp. Locks scrolling, traps focus between the X and the menu, closes
 * on Esc. Reduced motion: a plain fade.
 */
export function MobileMenu({ open, toggleRef, onClose, onNavigate }: Props) {
  const pathname = usePathname();
  const t = useTranslations();
  const lenis = useLenis();
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const smooth = lenis.current;
    smooth?.stop();
    const focus = requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>("a, button")?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab" || !panel.current) return;
      const items = [toggleRef.current, ...panel.current.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter(
        (el): el is HTMLElement => !!el,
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
      cancelAnimationFrame(focus);
      document.removeEventListener("keydown", onKey);
      html.style.overflow = prev;
      smooth?.start();
    };
  }, [open, onClose, lenis, toggleRef]);

  const links = [{ key: "home", href: "/" } as const, ...site.nav, { key: "resume", href: "/resume" } as const];

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panel}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t("nav.mobile")}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3, ease: EASE_OUT } }}
            exit={{ opacity: 0, transition: { duration: 0.22, ease: EASE_IN } }}
            className="fixed inset-0 z-[calc(var(--z-nav)-1)] flex flex-col overflow-y-auto bg-bg px-(--page-x) pt-[calc(var(--nav-h)+2rem)] pb-8 lg:hidden"
          >
            <motion.div
              aria-hidden
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1, transition: { duration: 1.2, ease: EASE_OUT } }}
              className="pointer-events-none absolute -bottom-1/2 left-1/2 -z-10 aspect-square w-[160vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,var(--glow),var(--glow-soft)_55%,transparent)]"
            />

            <nav aria-label={t("nav.mobile")}>
              <ul className="flex flex-col gap-1">
                {links.map((item, i) => {
                  const current = item.href === "/" ? pathname === "/" : isActive(pathname, item.href);
                  return (
                    <motion.li key={item.href} custom={i} variants={word} initial="hidden" animate="shown" exit="gone">
                      <Link
                        href={item.href}
                        onNavigate={onNavigate}
                        aria-current={current ? "page" : undefined}
                        className={cn(
                          "flex min-h-14 items-baseline gap-4 font-display text-[clamp(2.25rem,10vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.035em] transition-colors duration-200 [&:lang(km)]:tracking-normal",
                          current ? "text-fg" : "text-muted hover:text-fg",
                        )}
                      >
                        <span aria-hidden className="text-label w-6 shrink-0 text-accent-text">
                          {pad(i + 1)}
                        </span>
                        {t(`common.${item.key}`)}
                      </Link>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT, delay: 0.45 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
              className="mt-auto flex items-center gap-2 pt-10"
            >
              <LanguageSwitcher place="menu" onSwitch={onNavigate} />
              <ThemeToggle />
              <button
                type="button"
                onClick={() => {
                  onNavigate();
                  openCommands();
                }}
                aria-label={t("nav.search")}
                className="icon-btn"
              >
                <Search aria-hidden strokeWidth={1.75} className="size-[18px]" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
