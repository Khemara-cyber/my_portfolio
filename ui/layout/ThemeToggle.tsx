"use client";

import { useRef, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTheme, subscribeTheme, toggleTheme } from "@/lib/theme-client";
import type { Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/**
 * Sun / moon. A click swaps them (scale + fade, DUR.small, no rotation)
 * while the new theme grows as a circle out of this button (View
 * Transitions; instant with reduced motion). No animation on page load.
 */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "dark" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";
  const t = useTranslations("theme");
  const ref = useRef<HTMLButtonElement>(null);

  const icon =
    "absolute inset-0 size-[18px] transition-[scale,opacity] duration-(--dur-small) ease-in-out data-[hidden=true]:scale-50 data-[hidden=true]:opacity-0";

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => toggleTheme(next, ref.current)}
      aria-label={next === "light" ? t("toLight") : t("toDark")}
      className={cn("group/theme icon-btn", className)}
    >
      <span className="relative size-[18px]">
        <Sun strokeWidth={1.75} className={icon} data-hidden={theme === "light"} />
        <Moon strokeWidth={1.75} className={icon} data-hidden={theme === "dark"} />
      </span>
    </button>
  );
}
