"use client";

import { useRef, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTheme, subscribeTheme, toggleTheme } from "@/lib/theme-client";
import type { Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/**
 * Sun / moon. Hover turns the icon 20°; a click swaps them (rotate + scale
 * crossfade, 200ms) while the new theme grows as a circle out of this
 * button (View Transitions; instant with reduced motion).
 */
export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "dark" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";
  const t = useTranslations("theme");
  const ref = useRef<HTMLButtonElement>(null);

  const icon =
    "absolute inset-0 size-[18px] transition-[scale,rotate,opacity] duration-200 ease-out data-[hidden=true]:scale-50 data-[hidden=true]:opacity-0";

  return (
    <button
      ref={ref}
      type="button"
      onClick={() => toggleTheme(next, ref.current)}
      aria-label={next === "light" ? t("toLight") : t("toDark")}
      className={cn("group/theme icon-btn", className)}
    >
      <span className="relative size-[18px] transition-transform duration-300 ease-(--ease-spring) group-hover/theme:rotate-20">
        <Sun strokeWidth={1.75} className={cn(icon, "data-[hidden=true]:rotate-90")} data-hidden={theme === "light"} />
        <Moon strokeWidth={1.75} className={cn(icon, "data-[hidden=true]:-rotate-90")} data-hidden={theme === "dark"} />
      </span>
    </button>
  );
}
