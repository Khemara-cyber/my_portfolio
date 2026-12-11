"use client";

import { useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { useTranslations } from "next-intl";
import { getTheme, subscribeTheme, toggleTheme } from "@/lib/theme-client";
import type { Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export function ThemeToggle({ className }: { className?: string }) {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, () => "dark" as Theme);
  const next: Theme = theme === "dark" ? "light" : "dark";
  const t = useTranslations("theme");

  const toggle = () => toggleTheme(next);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={next === "light" ? t("toLight") : t("toDark")}
      className={cn(
        "group/theme relative flex size-11 items-center justify-center rounded-xs text-muted transition-colors duration-200 hover:text-fg",
        className,
      )}
    >
      <span className="relative size-[18px]">
        <Sun
          strokeWidth={1.5}
          className="absolute inset-0 size-[18px] transition-[transform,scale,rotate,opacity] duration-200 ease-out data-[hidden=true]:scale-50 data-[hidden=true]:rotate-90 data-[hidden=true]:opacity-0"
          data-hidden={theme === "light"}
        />
        <Moon
          strokeWidth={1.5}
          className="absolute inset-0 size-[18px] transition-[transform,scale,rotate,opacity] duration-200 ease-out data-[hidden=true]:scale-50 data-[hidden=true]:-rotate-90 data-[hidden=true]:opacity-0"
          data-hidden={theme === "dark"}
        />
      </span>
    </button>
  );
}
