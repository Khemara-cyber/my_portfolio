"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Logo } from "@/components/layout/Logo";
import dynamic from "next/dynamic";
import { openCommands } from "@/lib/commands";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useLocale, useTranslations } from "next-intl";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cvLink, cvReady, site } from "@/data/site";
import { cn, isActive } from "@/lib/utils";

// Loaded the first time the menu is opened, so it isn't part of the first page load.
const MobileMenu = dynamic(
  () => import("@/components/layout/MobileMenu").then((m) => m.MobileMenu),
  { ssr: false },
);

const noop = () => () => {};
/** "⌘K" on Apple devices, "Ctrl K" elsewhere (decided after hydration). */
function useShortcutLabel() {
  return useSyncExternalStore(
    noop,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K"),
    () => "⌘K",
  );
}

/**
 * Nav, 72px, on a solid background: hides on scroll down, returns on scroll
 * up or keyboard focus (200ms). A hairline appears once the page scrolls.
 * Phones: logo + menu button; everything else is in the menu.
 */
export function Nav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const shortcut = useShortcutLabel();
  const t = useTranslations();
  const cv = cvLink(useLocale() as Locale);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setScrolled(y > 8);
        if (Math.abs(y - last) < 6) return;
        setHidden(y > last && y > 160);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-(--z-nav) bg-bg transition-transform duration-200 ease-out motion-reduce:transition-none",
          hidden && !menuOpen && "-translate-y-full",
        )}
      >
        <div
          aria-hidden
          className={cn("absolute inset-x-0 bottom-0 h-px bg-line transition-opacity duration-150", scrolled ? "opacity-100" : "opacity-0")}
        />
        <nav
          aria-label={t("nav.primary")}
          className="shell relative flex h-(--nav-h) items-center justify-between gap-6"
        >
          <Logo />

          <div className="hidden items-center gap-8 md:flex lg:gap-12">
            <ul className="flex items-center gap-6 lg:gap-8">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={
                      isActive(pathname, item.href) ? "page" : undefined
                    }
                    className="link-draw flex min-h-11 items-center text-ui transition-colors duration-150 hover:text-accent-ink"
                  >
                    {t(`common.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2 lg:gap-4">
              <LanguageSwitcher />
              <button
                type="button"
                onClick={openCommands}
                aria-label={t("nav.openCommands")}
                aria-keyshortcuts="Meta+K Control+K"
                className="text-label flex min-h-11 items-center px-1 text-muted transition-colors duration-150 hover:text-fg"
              >
                <kbd className="rounded-xs border border-line px-2 py-1 font-mono text-micro tracking-normal">
                  {shortcut}
                </kbd>
              </button>
              <ThemeToggle />
              {cvReady && (
                <a
                  {...cv}
                  className="ml-2 inline-flex h-12 items-center gap-2 rounded-xs border border-muted/50 px-6 text-ui text-fg transition-colors duration-150 hover:border-fg hover:bg-surface focus-visible:border-fg focus-visible:bg-surface"
                >
                  {t("common.resume")} <span aria-hidden>↓</span>
                  <span className="sr-only">{t("common.resumeHint")}</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex items-center md:hidden">
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => {
                setMenuLoaded(true);
                setMenuOpen(true);
              }}
              className="flex min-h-11 min-w-11 items-center justify-end gap-2 text-label"
            >
              {t("nav.menu")}
              <span aria-hidden className="flex w-5 flex-col gap-2">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-3/5 self-end bg-current" />
              </span>
            </button>
          </div>
        </nav>
      </header>

      {menuLoaded && (
        <MobileMenu
          open={menuOpen}
          onClose={() => {
            setMenuOpen(false);
            menuButtonRef.current?.focus();
          }}
          onNavigate={() => setMenuOpen(false)}
        />
      )}
    </>
  );
}
