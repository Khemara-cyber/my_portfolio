"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Download, Search } from "lucide-react";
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
          "fixed inset-x-0 top-0 z-(--z-nav) border-b transition-[translate,background-color,border-color] duration-200 ease-out motion-reduce:transition-none",
          // Transparent over the hero; --surface with a thin border once scrolled
          scrolled ? "border-line bg-surface" : "border-transparent bg-transparent",
          hidden && !menuOpen && "-translate-y-full",
        )}
      >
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
                    className="link-draw text-label flex min-h-11 items-center text-muted transition-colors duration-200 hover:text-fg"
                  >
                    {t(`common.${item.key}`)}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              <LanguageSwitcher place="nav" className="mr-2" />
              <button
                type="button"
                onClick={openCommands}
                aria-label={t("nav.search")}
                aria-keyshortcuts="Meta+K Control+K"
                className="group/search icon-btn relative"
              >
                <Search aria-hidden strokeWidth={1.5} className="size-[18px]" />
                {/* Tooltip: hover or keyboard focus, 150ms */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-full left-1/2 mt-2 -translate-x-1/2 rounded-full border border-line bg-surface px-3 py-1.5 text-micro whitespace-nowrap text-fg opacity-0 transition-opacity duration-150 group-hover/search:opacity-100 group-focus-visible/search:opacity-100"
                >
                  {t("nav.search")} <kbd lang="en" className="ml-1 text-muted">{shortcut}</kbd>
                </span>
              </button>
              <ThemeToggle />
              {cvReady && (
                <a
                  {...cv}
                  className="btn ml-2 min-h-11 bg-accent px-5 text-on-accent hover:bg-[color-mix(in_oklab,var(--accent)_82%,white)]"
                >
                  {t("common.resume")} <Download aria-hidden strokeWidth={1.5} className="size-4" />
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
              className="flex min-h-11 min-w-11 items-center justify-end gap-3 text-label"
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
