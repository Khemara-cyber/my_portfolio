"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/** Home sections, top to bottom: id on the page + the label shown to screen readers and on hover. */
const SECTIONS = [
  { id: "top", key: "common.home" },
  { id: "glance", key: "glance.label" },
  { id: "work", key: "work.label" },
  { id: "stack", key: "stack.label" },
  { id: "approach", key: "approach.label" },
  { id: "education", key: "education.label" },
  { id: "contact", key: "contactCta.label" },
] as const;

/**
 * Vertical section indicator on the left edge of Home (≥1280px): one thin
 * line per section, the current one longer and in --accent-text. Each line
 * is a link to its section; its name slides in on hover or focus.
 */
export function SectionRail() {
  const t = useTranslations();
  const [active, setActive] = useState<string>("top");

  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => Boolean(e));
    // The current section is the last one whose top has passed the middle of the screen.
    const io = new IntersectionObserver(
      () => {
        const mid = window.innerHeight / 2;
        let current = els[0]?.id ?? "top";
        for (const el of els) if (el.getBoundingClientRect().top <= mid) current = el.id;
        setActive(current);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1], rootMargin: "-50% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav aria-label={t("nav.sections")} className="fixed top-1/2 left-4 z-(--z-content) hidden -translate-y-1/2 xl:block 2xl:left-8">
      <ul className="flex flex-col gap-1">
        {SECTIONS.map((s) => {
          const on = s.id === active;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={on ? "true" : undefined}
                className="group/rail flex h-5 items-center gap-3 rounded-full focus-visible:outline-offset-2"
              >
                <span
                  aria-hidden
                  className={cn(
                    "h-px transition-[width,background-color] duration-300 ease-out",
                    on ? "w-8 bg-accent-ink" : "w-4 bg-line-strong group-hover/rail:w-6 group-hover/rail:bg-fg",
                  )}
                />
                <span className="text-micro -translate-x-1 rounded-full border border-line bg-(--glass-strong) px-2.5 py-1 text-muted uppercase opacity-0 transition-[opacity,translate] duration-200 group-hover/rail:translate-x-0 group-hover/rail:opacity-100 group-focus-visible/rail:translate-x-0 group-focus-visible/rail:opacity-100">
                  {t(s.key)}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
