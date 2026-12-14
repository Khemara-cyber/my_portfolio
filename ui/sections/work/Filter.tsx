"use client";

import { createContext, use, useEffect, useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { SPRING } from "@/lib/motion";
import { cn } from "@/lib/utils";

const Ctx = createContext<string | null>(null);

/**
 * Work filters: one pill per technology, "All" first. The choice lives in
 * the URL (?tech=Next.js) so a filtered list can be shared. Projects that
 * don't match leave; the ones that do rise back in. A polite live region
 * says how many are shown.
 */
export function FilterProvider({
  options,
  tags,
  allLabel,
  children,
}: {
  options: string[];
  /** Each project's techs, in page order: for the count */
  tags: string[][];
  allLabel: string;
  children: ReactNode;
}) {
  const t = useTranslations("workPage");
  const reduced = useReducedMotion();
  const [tech, setTech] = useState<string | null>(null);

  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get("tech");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the URL after hydration
    if (wanted && options.includes(wanted)) setTech(wanted);
  }, [options]);

  const choose = (next: string | null) => {
    setTech(next);
    const url = new URL(window.location.href);
    if (next) url.searchParams.set("tech", next);
    else url.searchParams.delete("tech");
    window.history.replaceState(window.history.state, "", url);
  };

  const shown = tech ? tags.filter((list) => list.includes(tech)).length : tags.length;
  const pills = [{ value: null, label: allLabel }, ...options.map((o) => ({ value: o, label: o }))];

  return (
    <Ctx value={tech}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label={t("filterLabel")} className="-mx-1 flex flex-wrap gap-1.5">
          {pills.map((p) => {
            const on = p.value === tech;
            return (
              <button
                key={p.label}
                type="button"
                aria-pressed={on}
                onClick={() => choose(p.value)}
                className={cn(
                  "relative inline-flex min-h-11 items-center rounded-full px-4.5 text-ui font-medium transition-colors duration-200",
                  on ? "text-on-accent" : "text-muted hover:text-fg",
                )}
              >
                {on && (
                  <motion.span
                    aria-hidden
                    layoutId="filter-pill"
                    transition={reduced ? { duration: 0 } : SPRING.snappy}
                    className="absolute inset-0 -z-10 rounded-full bg-accent"
                  />
                )}
                <span lang={p.value ? "en" : undefined}>{p.label}</span>
              </button>
            );
          })}
        </div>
        <p role="status" className="text-meta text-muted">
          {t("showing", { count: shown, total: tags.length })}
        </p>
      </div>
      {children}
    </Ctx>
  );
}

/** One project in the filtered list. */
export function FilterItem({ tags, children }: { tags: string[]; children: ReactNode }) {
  const tech = use(Ctx);
  const match = !tech || tags.includes(tech);
  return (
    <div hidden={!match} className="motion-safe:animate-[filter-in_600ms_var(--ease-out)_both]">
      {children}
    </div>
  );
}
