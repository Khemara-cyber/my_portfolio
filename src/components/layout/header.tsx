"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import { site } from "@/content/site";
import { Link, usePathname } from "@/i18n/navigation";
import { openCommands } from "@/lib/commands";
import { DUR, EASE, T } from "@/lib/motion";
import { cn, isActive } from "@/lib/utils";
import { FOCUS_KEY, LanguageSwitcher } from "@/components/layout/language-switcher";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";

// The phone menu is fetched when the browser is idle on a small screen, or
// on the first tap, then rendered directly.
type MenuComponent = typeof import("@/components/layout/mobile-menu").MobileMenu;
let menuModule: Promise<MenuComponent> | null = null;
const loadMenu = () => (menuModule ??= import("@/components/layout/mobile-menu").then((m) => m.MobileMenu));

const noop = () => () => {};
/** "⌘K" on Apple devices, "Ctrl K" elsewhere (after hydration). */
const useShortcut = () =>
  useSyncExternalStore(
    noop,
    () => (/Mac|iPhone|iPad/.test(navigator.userAgent) ? "⌘K" : "Ctrl K"),
    () => "⌘K",
  );

/**
 * The site header (Motion). Transparent at the top of a page; after 40px of
 * scroll a blurred background fades in (DUR.small, CSS: the blur has to sit
 * on the header itself, which has its own view-transition-name and so
 * blurs nothing behind it from a child). It slides out of the
 * way while scrolling down and back on the way up (or on keyboard focus),
 * and is always there near the top. Links go muted → cream under a small
 * glass pill that glides from link to link on hover and dips on press; a small
 * red dot slides between links to the current page (layoutId). Résumé
 * fills with dark red from the bottom on hover. Its state is
 * mirrored on <html data-nav> for elements that sit under it.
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
  // The hover pill: where it sits, whether it shows, pressed, and whether to
  // jump there (first hover) rather than glide from the last link
  const [pill, setPill] = useState({ x: 0, w: 0, on: false, down: false, snap: true });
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

  // Every new page arrives with the navbar showing (only scrolling down
  // hides it again). Adjusted while rendering, React's way for state that
  // follows a prop.
  const [pagePath, setPagePath] = useState(pathname);
  if (pagePath !== pathname) {
    setPagePath(pathname);
    setHidden(false);
  }

  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 40);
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

  const shown = !(hidden && !open);
  useEffect(() => {
    document.documentElement.dataset.nav = shown ? "shown" : "hidden";
  }, [shown]);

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
      <motion.header
        style={{ viewTransitionName: "site-header" }}
        onFocusCapture={() => setHidden(false)}
        initial={false}
        animate={{ y: shown ? "0%" : "-100%" }}
        transition={reduced ? { duration: 0 } : shown ? { duration: DUR.small, ease: EASE.out } : { duration: DUR.small, ease: EASE.exit }}
        className={cn(
          "fixed inset-x-0 top-0 z-(--z-nav) transition-[background-color,backdrop-filter] duration-(--dur-small) ease-out motion-reduce:transition-none",
          solid && !open ? "bg-(--nav-solid) backdrop-blur-md backdrop-saturate-150" : "bg-transparent backdrop-blur-none",
        )}
      >
        <nav aria-label={t("nav.primary")} className="shell flex h-(--nav-h) items-center justify-between gap-6">
          <Logo onNavigate={() => setOpen(false)} />

          <ul
            onMouseLeave={() => setPill((p) => ({ ...p, on: false }))}
            className="relative hidden items-center gap-1 lg:flex xl:absolute xl:left-1/2 xl:-translate-x-1/2"
          >
            {/* Hover: one soft pill glides from link to link, and fades away when the pointer leaves */}
            <motion.span
              aria-hidden
              initial={false}
              animate={{ x: pill.x, width: pill.w, opacity: pill.on ? 1 : 0, scale: pill.down ? 0.94 : 1 }}
              transition={{
                x: pill.snap || reduced ? { duration: 0 } : { duration: DUR.medium, ease: EASE.out },
                width: pill.snap || reduced ? { duration: 0 } : { duration: DUR.medium, ease: EASE.out },
                opacity: { duration: pill.on ? DUR.micro : DUR.small, ease: EASE.out },
                scale: { duration: DUR.micro, ease: EASE.out },
              }}
              className="pointer-events-none absolute inset-y-1 left-0 rounded-full bg-(image:--glass-fill) shadow-(--glass-edge) backdrop-blur-sm backdrop-saturate-150"
            />
            {site.nav.map((item) => {
              const current = item.href === active;
              return (
                <li
                  key={item.href}
                  onMouseEnter={(e) => {
                    const li = e.currentTarget;
                    setPill((p) => ({ x: li.offsetLeft, w: li.offsetWidth, on: true, down: false, snap: !p.on }));
                  }}
                  onMouseDown={() => setPill((p) => ({ ...p, down: true }))}
                  onMouseUp={() => setPill((p) => ({ ...p, down: false }))}
                >
                  <Link
                    href={item.href}
                    aria-current={current ? "page" : undefined}
                    className={cn(
                      "relative flex h-11 items-center rounded-full px-3.5 text-ui font-medium transition-[color,scale] duration-(--dur-small) ease-(--ease-out) hover:text-fg active:scale-[0.96] active:duration-(--dur-micro)",
                      current ? "text-fg" : "text-muted",
                    )}
                  >
                    {t(`common.${item.key}`)}
                    {current && (
                      <motion.span
                        aria-hidden
                        layoutId="nav-dot"
                        transition={reduced ? { duration: 0 } : T.slide}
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
              className="group/search icon-btn"
            >
              <Search
                aria-hidden
                strokeWidth={1.75}
                className="size-[18px] transition-transform duration-(--dur-small) ease-(--ease-out) group-hover/search:-rotate-12 group-hover/search:scale-110 motion-reduce:transition-none"
              />
            </button>
            <ThemeToggle />
            <Link
              href="/resume"
              aria-current={isActive(pathname, "/resume") ? "page" : undefined}
              className="group/resume relative ml-1.5 inline-flex min-h-10 items-center overflow-hidden rounded-full px-4.5 text-ui font-semibold text-fg ring-1 ring-border-strong transition-[box-shadow,color,scale] duration-(--dur-small) ease-(--ease-out) ring-inset hover:text-on-accent hover:ring-accent active:scale-[0.96] active:duration-(--dur-micro) aria-[current=page]:ring-accent-text"
            >
              {/* Hover: dark red rises from the bottom and the label turns cream */}
              <span
                aria-hidden
                className="absolute inset-0 translate-y-[101%] rounded-full bg-accent transition-transform duration-(--dur-medium) ease-(--ease-out) group-hover/resume:translate-y-0 motion-reduce:transition-none"
              />
              <span className="relative">{t("common.resume")}</span>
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
              <span className={cn("absolute inset-x-0 top-0 h-[1.5px] rounded-full bg-current transition-[translate,rotate] duration-(--dur-small)", open && "translate-y-[5.25px] rotate-45")} />
              <span className={cn("absolute right-0 bottom-0 h-[1.5px] w-3/5 rounded-full bg-current transition-[translate,rotate,width] duration-(--dur-small)", open && "w-full -translate-y-[5.25px] -rotate-45")} />
            </span>
          </button>
        </nav>
      </motion.header>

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
