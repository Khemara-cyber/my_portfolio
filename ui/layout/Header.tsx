"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { site } from "@/data/site";
import { Link, usePathname } from "@/i18n/navigation";
import { openCommands } from "@/lib/commands";
import { SPRING } from "@/lib/motion";
import { cn, isActive } from "@/lib/utils";
import { FOCUS_KEY, LanguageSwitcher } from "@/ui/layout/LanguageSwitcher";
import { Logo } from "@/ui/layout/Logo";
import { ThemeToggle } from "@/ui/layout/ThemeToggle";

// The phone menu is fetched when the browser is idle on a small screen, or
// on the first tap, then rendered directly.
type MenuComponent = typeof import("@/ui/layout/MobileMenu").MobileMenu;
let menuModule: Promise<MenuComponent> | null = null;
const loadMenu = () => (menuModule ??= import("@/ui/layout/MobileMenu").then((m) => m.MobileMenu));

const noop = () => () => {};
/** "⌘K" on Apple devices, "Ctrl K" elsewhere (after hydration). */
const useShortcut = () =>
  useSyncExternalStore(
    noop,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K"),
    () => "⌘K",
  );

/**
 * The site header. Transparent and borderless at the top of a page; once
 * the page scrolls it becomes blurred black. It steps out of the way while
 * scrolling down and returns on the way up (or on keyboard focus).
 * Links go muted → cream; a small red dot sits under the current page.
 * Below 1024px: the logo and a menu button.
 */
export function Header() {
  const pathname = usePathname();
  const t = useTranslations();
  const reduced = useReducedMotion();
  const shortcut = useShortcut();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [Menu, setMenu] = useState<MenuComponent | null>(null);
  const menuButton = useRef<HTMLButtonElement>(null);
  const active = site.nav.find((item) => isActive(pathname, item.href))?.href;

  // Language switched from the phone menu: focus returns to the menu button
  useEffect(() => {
    if (sessionStorage.getItem(FOCUS_KEY) !== "menu") return;
    sessionStorage.removeItem(FOCUS_KEY);
    if (menuButton.current?.checkVisibility()) menuButton.current.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (window.matchMedia("(min-width: 1024px)").matches) return;
    const warm = () => void loadMenu().then((m) => setMenu(() => m));
    const id = window.setTimeout(warm, 2000);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 24);
        if (Math.abs(y - last) < 6) return;
        setHidden(y > last && y > 120);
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

  const toggle = () => {
    if (open) return setOpen(false);
    if (Menu) return setOpen(true);
    void loadMenu().then((m) => {
      setMenu(() => m);
      setOpen(true);
    });
  };

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "fixed inset-x-0 top-0 z-(--z-nav) transition-[translate,background-color] duration-500 ease-(--ease-out) motion-reduce:transition-none",
          hidden && !open && "-translate-y-full",
          solid && !open ? "bg-(--nav-solid) backdrop-blur-xl backdrop-saturate-150" : "bg-transparent",
        )}
      >
        <nav aria-label={t("nav.primary")} className="shell flex h-(--nav-h) items-center justify-between gap-6">
          <Logo onNavigate={() => setOpen(false)} />

          <ul className="hidden items-center gap-1 lg:flex xl:absolute xl:left-1/2 xl:-translate-x-1/2">
            {site.nav.map((item) => {
              const current = item.href === active;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "relative flex h-11 items-center px-3.5 text-ui font-medium transition-colors duration-200 hover:text-fg",
                      current ? "text-fg" : "text-muted",
                    )}
                  >
                    {t(`common.${item.key}`)}
                    {current && (
                      <motion.span
                        aria-hidden
                        layoutId="nav-dot"
                        transition={reduced ? { duration: 0 } : SPRING.snappy}
                        className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent-text"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden items-center gap-1.5 lg:flex">
            <LanguageSwitcher place="nav" />
            <button
              type="button"
              onClick={openCommands}
              aria-label={`${t("nav.search")} (${shortcut})`}
              aria-keyshortcuts="Meta+K Control+K"
              title={`${t("nav.search")} · ${shortcut}`}
              className="icon-btn"
            >
              <Search aria-hidden strokeWidth={1.75} className="size-[18px]" />
            </button>
            <ThemeToggle />
            <Link
              href="/resume"
              aria-current={isActive(pathname, "/resume") ? "page" : undefined}
              className="ml-1.5 inline-flex min-h-10 items-center rounded-full px-4.5 text-ui font-semibold text-fg ring-1 ring-border-strong transition-[box-shadow,color,background-color] duration-200 ring-inset hover:bg-surface hover:text-accent-text hover:ring-accent-text aria-[current=page]:bg-surface"
            >
              {t("common.resume")}
            </Link>
          </div>

          {/* Menu: two lines → X */}
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.close") : t("nav.menu")}
            onClick={toggle}
            className="icon-btn lg:hidden"
          >
            <span aria-hidden className="relative block h-3 w-5">
              <span className={cn("absolute inset-x-0 top-0 h-[1.5px] rounded-full bg-current transition-[translate,rotate] duration-300", open && "translate-y-[5.25px] rotate-45")} />
              <span className={cn("absolute right-0 bottom-0 h-[1.5px] w-3/5 rounded-full bg-current transition-[translate,rotate,width] duration-300", open && "w-full -translate-y-[5.25px] -rotate-45")} />
            </span>
          </button>
        </nav>
      </header>

      {Menu && (
        <Menu
          open={open}
          toggleRef={menuButton}
          onClose={() => {
            setOpen(false);
            menuButton.current?.focus();
          }}
          onNavigate={() => setOpen(false)}
        />
      )}
    </>
  );
}
