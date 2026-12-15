"use client";

import { useEffect, useRef, type RefObject } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { site } from "@/content/site";
import { Link, usePathname } from "@/i18n/navigation";
import { openCommands } from "@/lib/commands";
import { DUR, EASE, exit } from "@/lib/motion";
import { cn, isActive, pad } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { useLenis } from "@/components/providers/smooth-scroll";

type Props = {
  open: boolean;
  /** The header's menu button (the X): part of the focus trap */
  toggleRef: RefObject<HTMLButtonElement | null>;
  onClose: () => void;
  onNavigate: () => void;
};

/** Each link rises out of its own mask, 50ms apart; closing is the reverse, faster */
const word = {
  hidden: { y: "110%" },
  shown: (i: number) => ({ y: "0%", transition: { duration: DUR.large, ease: EASE.out, delay: 0.06 + i * 0.05 } }),
  gone: (i: number) => ({ y: "110%", transition: { duration: exit(DUR.small), ease: EASE.exit, delay: i * 0.015 } }),
};

/**
 * Full-screen phone menu under the header (Motion). The background fades
 * in and the pages rise out of masks one by one (50ms apart); closing is
 * the reverse, faster (250ms). Stops Lenis and locks scrolling while open,
 * traps focus between the X and the menu, closes on Esc. Reduced motion:
 * a plain fade.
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

  // Journey sits right after About here (the header keeps it out to stay minimal)
  const nav = site.nav.flatMap((n) => (n.key === "about" ? [n, { key: "journey", href: "/journey" } as const] : [n]));
  const links = [{ key: "home", href: "/" } as const, ...nav, { key: "resume", href: "/resume" } as const];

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
            animate={{ opacity: 1, transition: { duration: DUR.small, ease: EASE.out } }}
            exit={{ opacity: 0, transition: { duration: DUR.small, ease: EASE.exit, delay: 0.08 } }}
            className="fixed inset-0 z-[calc(var(--z-nav)-1)] flex flex-col overflow-y-auto bg-bg px-(--page-x) pt-[calc(var(--nav-h)+2rem)] pb-8 lg:hidden [@media(max-height:700px)]:pt-[calc(var(--nav-h)+1rem)] [@media(max-height:700px)]:pb-6"
          >

            <nav aria-label={t("nav.mobile")}>
              <ul className="flex flex-col gap-1">
                {links.map((item, i) => {
                  const current = item.href === "/" ? pathname === "/" : isActive(pathname, item.href);
                  return (
                    <li key={item.href} className="overflow-hidden">
                      <motion.div custom={i} variants={word} initial="hidden" animate="shown" exit="gone">
                      <Link
                        href={item.href}
                        onNavigate={onNavigate}
                        aria-current={current ? "page" : undefined}
                        className={cn(
                          "menu-link flex min-h-14 items-baseline gap-4 font-display text-[clamp(2.25rem,10vw,3.5rem)] leading-[1.05] font-semibold tracking-[-0.035em] transition-colors duration-(--dur-small) [&:lang(km)]:tracking-normal",
                          current ? "text-fg" : "text-muted hover:text-fg",
                        )}
                      >
                        <span aria-hidden className="text-label w-6 shrink-0 text-accent-text">
                          {pad(i + 1)}
                        </span>
                        {t(`common.${item.key}`)}
                      </Link>
                      </motion.div>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0, transition: { duration: DUR.medium, ease: EASE.out, delay: 0.4 } }}
              exit={{ opacity: 0, transition: { duration: DUR.micro, ease: EASE.exit } }}
              className="mt-auto flex items-center gap-2 pt-10 [@media(max-height:700px)]:pt-5"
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
