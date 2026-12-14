"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { SPRING, useDemo } from "@/ui/demos/useDemo";
import { cn } from "@/lib/utils";

type Category = "Silk" | "Pottery" | "Silver";
const FILTERS = ["All", "Silk", "Pottery", "Silver"] as const;

const PRODUCTS: { name: string; category: Category; price: number }[] = [
  { name: "Silk krama", category: "Silk", price: 18 },
  { name: "Clay water jar", category: "Pottery", price: 22 },
  { name: "Silver betel box", category: "Silver", price: 56 },
  { name: "Ikat silk scarf", category: "Silk", price: 34 },
  { name: "Glazed tea bowl", category: "Pottery", price: 12 },
  { name: "Repoussé bowl", category: "Silver", price: 48 },
  { name: "Silk cushion", category: "Silk", price: 26 },
  { name: "Incense holder", category: "Pottery", price: 9 },
];

/** Step durations (ms), one per filter. */
const STEPS = [1900, 1700, 1700, 1700] as const;

/** Product art: simple line drawings, one per craft. */
function Art({ category }: { category: Category }) {
  return (
    <svg viewBox="0 0 40 30" fill="none" stroke="currentColor" strokeWidth="0.9" className="size-full text-muted" aria-hidden>
      {category === "Silk" && (
        <>
          <path d="M8 22 C14 10 26 10 32 22" className="text-accent-text" stroke="currentColor" />
          <path d="M8 18 C14 6 26 6 32 18" />
          <path d="M12 24 L28 24" />
        </>
      )}
      {category === "Pottery" && (
        <>
          <path d="M16 6 H24 M17 6 C17 10 11 12 11 18 C11 23 15 25 20 25 C25 25 29 23 29 18 C29 12 23 10 23 6" />
          <path d="M12 17 H28" className="text-accent-text" stroke="currentColor" />
        </>
      )}
      {category === "Silver" && (
        <>
          <path d="M20 5 L30 15 L20 25 L10 15 Z" />
          <path d="M20 10 L25 15 L20 20 L15 15 Z" className="text-accent-text" stroke="currentColor" />
        </>
      )}
    </svg>
  );
}

/**
 * KhmerCraft, live: the marketplace grid. The category filter switches and
 * the product cards rearrange with a spring layout animation.
 */
export function KhmerCraftDemo() {
  const { ref, step, reduced } = useDemo(STEPS);
  const active = reduced ? "All" : FILTERS[step];
  const items = PRODUCTS.filter((p) => active === "All" || p.category === active);

  return (
    <div ref={ref} className="demo">
      <div className="demo-ui flex h-full flex-col text-fg">
        {/* Header */}
        <div className="flex items-center justify-between gap-[1em] border-b border-border px-[1.2em] py-[0.7em]">
          <p className="font-display text-[1.35em] leading-none">KhmerCraft</p>
          <p className="hidden flex-1 rounded-full border border-border px-[0.9em] py-[0.3em] text-[0.78em] text-muted @[420px]:block">
            Search handmade crafts…
          </p>
          <p className="text-[0.82em] text-muted">Cart (0)</p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col p-[1.2em]">
          <div className="flex items-baseline justify-between">
            <p className="text-[1.15em] tracking-[-0.01em]">Made in Cambodia</p>
            <p className="text-[0.75em] text-muted tabular-nums">{items.length} items</p>
          </div>

          {/* Filter */}
          <LayoutGroup id="kc-filter">
            <ul className="mt-[0.7em] flex gap-[0.4em]">
              {FILTERS.map((f) => (
                <li key={f} className="relative px-[0.9em] py-[0.3em] text-[0.8em]">
                  {f === active && (
                    <motion.span
                      layoutId="kc-chip"
                      transition={reduced ? { duration: 0 } : SPRING}
                      className="absolute inset-0 rounded-full bg-fg"
                    />
                  )}
                  <span className={cn("relative transition-colors duration-150", f === active ? "text-bg" : "text-muted")}>{f}</span>
                </li>
              ))}
            </ul>
          </LayoutGroup>

          {/* Grid */}
          <motion.ul layout className="mt-[0.9em] grid grid-cols-4 gap-[0.7em] @[640px]:gap-[0.9em]">
            <AnimatePresence initial={false} mode="popLayout">
              {items.map((p) => (
                <motion.li
                  key={p.name}
                  layout
                  initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.18 } }}
                  transition={reduced ? { duration: 0 } : SPRING}
                  className="overflow-hidden rounded-[0.45em] border border-border bg-bg"
                >
                  <div className="aspect-square bg-surface p-[1.1em]">
                    <Art category={p.category} />
                  </div>
                  <div className="px-[0.6em] py-[0.5em]">
                    <p className="truncate text-[0.8em]">{p.name}</p>
                    <p className="flex justify-between text-[0.7em] text-muted">
                      <span>{p.category}</span>
                      <span className="text-fg tabular-nums">${p.price}</span>
                    </p>
                  </div>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>
        </div>
      </div>
    </div>
  );
}
