"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowDown } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ButtonLink } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { cvReady, site } from "@/data/site";
import { cn, isActive } from "@/lib/utils";

/**
 * Sticky nav: hides on scroll down, returns on scroll up or keyboard focus.
 * The blurred background only appears once the page has scrolled.
 */
export function Nav() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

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
        <nav aria-label="Primary" className="shell relative flex h-(--nav-h) items-center justify-between gap-6">
          <Logo />

          <div className="hidden items-center gap-10 md:flex">
            <ul className="flex items-center gap-8">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <TransitionLink
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className="flex min-h-11 items-center text-sm transition-colors duration-150 hover:text-accent-ink focus-visible:text-accent-ink aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-[1.5px] aria-[current=page]:underline-offset-[0.45em]"
                  >
                    {item.label}
                  </TransitionLink>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <ThemeToggle />
              {cvReady && (
                <ButtonLink
                  href={site.cv.href}
                  download={site.cv.fileName}
                  variant="quiet"
                  size="sm"
                  icon={<ArrowDown strokeWidth={1.5} />}
                  srHint="(PDF download)"
                >
                  Résumé
                </ButtonLink>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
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

      <MobileMenu
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }}
        onNavigate={() => setMenuOpen(false)}
      />
    </>
  );
}
