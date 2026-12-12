"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { Download, Search } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { openCommands } from "@/lib/commands";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { useLocale, useTranslations } from "next-intl";
import { FOCUS_KEY, LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { cvLink, cvReady, site } from "@/data/site";
import { cn, isActive } from "@/lib/utils";

// The phone menu isn't part of the first page load. It's fetched when the
// browser is idle on a small screen, or on the first tap on "Menu", and then
// rendered directly: no Suspense boundary, whose reveal React holds back
// ~300ms, which made the first open feel slow.
type MenuComponent = typeof import("@/components/layout/MobileMenu").MobileMenu;
let menuModule: Promise<MenuComponent> | null = null;
const loadMenu = () => (menuModule ??= import("@/components/layout/MobileMenu").then((m) => m.MobileMenu));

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
 * Nav: a floating glass bar, inset from the screen edges. Logo left, page
 * links in the middle (the current one on a sliding coral-edged pill),
 * language, search, theme and the coral Résumé button on the right. Fully
 * transparent at the very top; glass once the page scrolls. Hides on scroll
 * down, returns on scroll up or keyboard focus (250ms).
 * Below 1024px: logo + a "menu" button; everything else is in the menu.
 */
export function Nav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [Menu, setMenu] = useState<MenuComponent | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const shortcut = useShortcutLabel();
  const t = useTranslations();
  const cv = cvLink(useLocale() as Locale);

  // Switched language from the phone menu: the menu is closed on the new
  // page, so focus goes back to the button that opens it.
  useEffect(() => {
    if (sessionStorage.getItem(FOCUS_KEY) !== "menu") return;
    sessionStorage.removeItem(FOCUS_KEY);
    if (menuButtonRef.current?.checkVisibility()) menuButtonRef.current.focus({ preventScroll: true });
  }, []);

  // Warm the menu chunk while idle, only where the menu button is shown (<1024px)
  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    const warm = () => void loadMenu().then((m) => setMenu(() => m));
    // The looping hero animations can keep the browser from ever being idle: cap the wait
    if (typeof window.requestIdleCallback !== "function") {
      const t = window.setTimeout(warm, 1500);
      return () => window.clearTimeout(t);
    }
    const id = window.requestIdleCallback(warm, { timeout: 2500 });
    return () => window.cancelIdleCallback(id);
  }, []);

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
          "fixed inset-x-0 top-0 z-(--z-nav) px-3 pt-3 transition-[translate] duration-300 ease-out motion-reduce:transition-none md:px-5 md:pt-4",
          hidden && !menuOpen && "-translate-y-[120%]",
        )}
      >
        <nav
          aria-label={t("nav.primary")}
          className={cn(
            "mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-6 rounded-full border pr-2 pl-4 transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 md:pl-5",
            scrolled
              ? "border-(--glass-edge) bg-(--glass-strong) shadow-(--shadow-3d) backdrop-blur-xl"
              : "border-transparent bg-transparent",
          )}
        >
          <Logo />

          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-line bg-[color-mix(in_oklab,var(--surface)_45%,transparent)] p-1 backdrop-blur-md lg:flex">
            {site.nav.map((item, i) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href} className="intro-up" style={{ "--d": `${120 + i * 70}ms` } as CSSProperties}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-10 items-center gap-2 rounded-full px-4 text-ui font-medium transition-colors duration-200",
                      active ? "bg-sand text-on-sand" : "text-muted hover:bg-[color-mix(in_oklab,var(--text)_8%,transparent)] hover:text-fg",
                    )}
                  >
                    {active && <span aria-hidden className="size-1.5 rounded-full bg-accent" />}
                    {t(`common.${item.key}`)}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="intro-up hidden items-center gap-2 lg:flex" style={{ "--d": "340ms" } as CSSProperties}>
            <LanguageSwitcher place="nav" />
            <button
              type="button"
              onClick={openCommands}
              aria-label={t("nav.search")}
              aria-keyshortcuts="Meta+K Control+K"
              className="group/search icon-btn relative"
            >
              <Search aria-hidden strokeWidth={1.75} className="size-[18px]" />
              {/* Tooltip: hover or keyboard focus, 150ms */}
              <span
                aria-hidden
                className="glass pointer-events-none absolute top-full left-1/2 mt-3 -translate-x-1/2 rounded-full px-3 py-1.5 text-micro whitespace-nowrap text-fg opacity-0 transition-opacity duration-150 group-hover/search:opacity-100 group-focus-visible/search:opacity-100"
              >
                {t("nav.search")} <kbd lang="en" className="ml-1 text-muted">{shortcut}</kbd>
              </span>
            </button>
            <ThemeToggle />
            {cvReady && (
              <a {...cv} className="btn ml-1 min-h-11 bg-accent px-5 text-on-accent shadow-[0_8px_24px_-10px_var(--accent)] hover:-translate-y-0.5">
                {t("common.resume")} <Download aria-hidden strokeWidth={2} className="size-4" />
                <span className="sr-only">{t("common.resumeHint")}</span>
              </a>
            )}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => {
              if (Menu) return setMenuOpen(true);
              void loadMenu().then((m) => {
                setMenu(() => m);
                setMenuOpen(true);
              });
            }}
            className="btn min-h-11 gap-3 border border-line-strong px-5 text-fg backdrop-blur-md lg:hidden"
          >
            {t("nav.menu")}
            <span aria-hidden className="flex w-4 flex-col gap-[5px]">
              <span className="h-[1.5px] w-full rounded-full bg-current" />
              <span className="h-[1.5px] w-2/3 self-end rounded-full bg-current" />
            </span>
          </button>
        </nav>
      </header>

      {Menu && (
        <Menu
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
