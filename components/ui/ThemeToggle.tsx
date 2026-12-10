"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_COLORS, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

function applyThemeColor(theme: Theme) {
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

const getTheme = (): Theme => (document.documentElement.dataset.theme === "light" ? "light" : "dark");

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribe, getTheme, () => "dark" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";

  const toggle = () => {
    const apply = () => {
      document.documentElement.dataset.theme = next;
      applyThemeColor(next);
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        /* private mode — theme still applies for this visit */
      }
    };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced && "startViewTransition" in document) document.startViewTransition(apply);
    else apply();
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} theme`}
      className={cn(
        "group/theme relative flex size-10 items-center justify-center rounded-xs border border-line text-muted transition-colors duration-150 hover:border-accent-ink hover:text-fg focus-visible:border-accent-ink focus-visible:text-fg",
        className,
      )}
    >
      <span className="relative size-[18px]">
        <Sun
          strokeWidth={1.25}
          className="absolute inset-0 size-[18px] transition-[transform,scale,rotate,opacity] duration-200 ease-out data-[hidden=true]:scale-50 data-[hidden=true]:rotate-90 data-[hidden=true]:opacity-0"
          data-hidden={theme === "light"}
        />
        <Moon
          strokeWidth={1.25}
          className="absolute inset-0 size-[18px] transition-[transform,scale,rotate,opacity] duration-200 ease-out data-[hidden=true]:scale-50 data-[hidden=true]:-rotate-90 data-[hidden=true]:opacity-0"
          data-hidden={theme === "dark"}
        />
      </span>
    </button>
  );
}
