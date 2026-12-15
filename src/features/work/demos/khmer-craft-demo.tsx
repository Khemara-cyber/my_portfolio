"use client";

import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { SPRING, useDemo } from "@/features/work/demos/use-demo";
import { cn } from "@/lib/utils";

type Category = "Silk" | "Pottery" | "Silver";
const FILTERS = ["All", "Silk", "Pottery", "Silver"] as const;

const PRODUCTS: { name: string; artisan: string; category: Category; price: number }[] = [
  { name: "Silk krama", artisan: "Takeo weavers", category: "Silk", price: 18 },
  { name: "Clay water jar", artisan: "Kampong Chhnang", category: "Pottery", price: 22 },
  { name: "Silver betel box", artisan: "Kampong Luong", category: "Silver", price: 56 },
  { name: "Ikat silk scarf", artisan: "Koh Dach studio", category: "Silk", price: 34 },
  { name: "Glazed tea bowl", artisan: "Kampong Chhnang", category: "Pottery", price: 12 },
  { name: "Repoussé bowl", artisan: "Kampong Luong", category: "Silver", price: 48 },
  { name: "Silk cushion", artisan: "Takeo weavers", category: "Silk", price: 26 },
  { name: "Silk table runner", artisan: "Koh Dach studio", category: "Silk", price: 30 },
  { name: "Silk sampot", artisan: "Takeo weavers", category: "Silk", price: 64 },
  { name: "Clay cooking pot", artisan: "Kampong Chhnang", category: "Pottery", price: 15 },
  { name: "Silver earrings", artisan: "Kampong Luong", category: "Silver", price: 28 },
  { name: "Silk wallet", artisan: "Koh Dach studio", category: "Silk", price: 14 },
  { name: "Incense holder", artisan: "Kampong Chhnang", category: "Pottery", price: 9 },
  { name: "Silver bracelet", artisan: "Kampong Luong", category: "Silver", price: 36 },
  { name: "Silk tote bag", artisan: "Takeo weavers", category: "Silk", price: 22 },
  { name: "Woven silk shawl", artisan: "Koh Dach studio", category: "Silk", price: 41 },
];

/** Steps (ms): blank · cards stagger in · filter switches to Silk (holds). */
const STEPS = [250, 1700, 0] as const;
const S = { cards: 1, silk: 2 } as const;

/**
 * KhmerCraft, live: the marketplace grid. Product cards come in, then the
 * filter switches from All to Silk and the grid rearranges.
 */
export function KhmerCraftDemo() {
  const { ref, step, reduced } = useDemo(STEPS);
  const active = step >= S.silk ? "Silk" : "All";
  const items = PRODUCTS.filter((p) => active === "All" || p.category === active);
  const showCards = reduced || step >= S.cards;

  return (
    <div ref={ref} className="demo">
      <div className="demo-ui flex h-full flex-col [--demo-fs:1.5cqw] text-fg">
        {/* Header */}
        <div className="flex items-center justify-between gap-[1em] border-b border-border px-[1.2em] py-[0.7em]">
          <p className="text-[1.2em] leading-none font-semibold tracking-[-0.01em]">KhmerCraft</p>
          <p className="hidden flex-1 rounded-full border border-border px-[0.9em] py-[0.3em] text-[0.78em] text-muted @[420px]:block">Search handmade crafts…</p>
          <p className="text-[0.82em] text-muted">Cart (0)</p>
        </div>

        <div className="flex min-h-0 flex-1 flex-col p-[1.1em]">
          <div className="flex items-center justify-between gap-[1em]">
            <LayoutGroup id="kc-filter">
              <ul className="flex gap-[0.3em]">
                {FILTERS.map((f) => (
                  <li key={f} className="relative px-[0.9em] py-[0.3em] text-[0.8em]">
                    {f === active && (
                      <motion.span layoutId="kc-chip" transition={reduced ? { duration: 0 } : SPRING} className="absolute inset-0 rounded-full bg-fg" />
                    )}
                    <span className={cn("relative transition-colors duration-(--dur-micro)", f === active ? "text-bg" : "text-muted")}>{f}</span>
                  </li>
                ))}
              </ul>
            </LayoutGroup>
            <p className="text-[0.75em] text-muted tabular-nums">{items.length} items</p>
          </div>

          {/* Grid: runs past the frame like a page, so it's full before and after filtering */}
          <ul className="mt-[0.9em] grid min-h-0 flex-1 grid-cols-4 content-start gap-[0.7em] overflow-hidden">
            <AnimatePresence initial={false} mode="popLayout">
              {showCards &&
                items.map((p, i) => (
                  <motion.li
                    key={p.name}
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.18 } }}
                    transition={reduced ? { duration: 0 } : { ...SPRING, delay: step === S.cards ? Math.min(i, 8) * 0.06 : 0 }}
                    className="overflow-hidden rounded-[0.45em] border border-border bg-bg"
                  >
                    <div aria-hidden className="relative aspect-[4/3] bg-surface-deep">
                      <span className="absolute top-[0.5em] left-[0.5em] rounded-full bg-bg/80 px-[0.5em] py-[0.1em] text-[0.62em] text-muted">{p.category}</span>
                    </div>
                    <div className="px-[0.6em] py-[0.5em]">
                      <p className="truncate text-[0.8em] font-medium">{p.name}</p>
                      <p className="flex justify-between gap-[0.5em] text-[0.68em] text-muted">
                        <span className="truncate">{p.artisan}</span>
                        <span className="text-fg tabular-nums">${p.price}</span>
                      </p>
                    </div>
                  </motion.li>
                ))}
            </AnimatePresence>
          </ul>
        </div>
      </div>
    </div>
  );
}
