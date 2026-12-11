"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Command } from "lucide-react";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/layout/Logo";
import dynamic from "next/dynamic";
import { openCommands } from "@/lib/commands";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import Link from "next/link";
import { cvLinkProps, cvReady, site } from "@/data/site";
import { cn, isActive, pad } from "@/lib/utils";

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
 * Sticky nav: hides on scroll down, returns on scroll up or keyboard focus.
 * The blurred background only appears once the page has scrolled.
 */
export function Nav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuLoaded, setMenuLoaded] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const shortcut = useShortcutLabel();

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
          "fixed inset-x-0 top-0 z-(--z-nav) transition-transform duration-300 ease-out motion-reduce:transition-none",
          hidden && !menuOpen && "-translate-y-full",
        )}
      >
        <div
          aria-hidden
          className={cn(
            "absolute inset-0 border-b border-line bg-bg/90 backdrop-blur-md transition-opacity duration-150",
            scrolled ? "opacity-100" : "opacity-0",
          )}
        />
        <nav
          aria-label="Primary"
          className="shell relative flex h-(--nav-h) items-center justify-between gap-6"
        >
          <Logo />

          <div className="hidden items-center gap-10 md:flex">
            <ul className="flex items-center gap-8">
              {site.nav.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={
                      isActive(pathname, item.href) ? "page" : undefined
                    }
                    className="group/nav flex min-h-11 items-center gap-2 text-sm"
                  >
                    <span
                      aria-hidden
                      className="text-label text-[0.625rem] text-muted transition-colors duration-200 group-hover/nav:text-accent-ink"
                    >
                      {pad(i + 1)}
                    </span>
                    <span className="link-draw">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={openCommands}
                aria-label="Open command menu"
                aria-keyshortcuts="Meta+K Control+K"
                className="text-label flex min-h-11 items-center px-1 text-muted transition-colors duration-150 hover:text-fg"
              >
                <kbd className="rounded-xs border border-line px-1.5 py-0.5 font-mono text-[0.6875rem] tracking-normal">
                  {shortcut}
                </kbd>
              </button>
              <ThemeToggle />
              {cvReady && (
                <a
                  {...cvLinkProps}
                  className="inline-flex min-h-11 items-center gap-2 border border-muted px-4 text-[0.875rem] text-fg transition-colors duration-150 hover:border-accent-ink hover:text-accent-ink focus-visible:border-accent-ink focus-visible:text-accent-ink"
                >
                  Résumé <span aria-hidden>↓</span>
                  <span className="sr-only">(PDF, opens in a new tab)</span>
                </a>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <button
              type="button"
              onClick={openCommands}
              aria-label="Open command menu"
              className="flex size-11 items-center justify-center text-muted transition-colors duration-150 hover:text-fg"
            >
              <Command aria-hidden strokeWidth={1.25} className="size-[18px]" />
            </button>
            <ThemeToggle />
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
              Menu
              <span aria-hidden className="flex w-5 flex-col gap-1.5">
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
