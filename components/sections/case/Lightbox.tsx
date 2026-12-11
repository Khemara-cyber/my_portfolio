"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { useLenis } from "@/components/providers/SmoothScroll";
import type { Media } from "@/data/projects";
import { EASE_OUT } from "@/lib/motion";
import { cn, pad } from "@/lib/utils";

const LightboxContext = createContext<(index: number) => void>(() => {});

/**
 * Full-screen image viewer on a native <dialog>: the browser handles the
 * focus trap, Esc, inert background and returning focus to the trigger.
 * ← / → step through, clicking the backdrop closes.
 */
export function LightboxProvider({ items, children }: { items: Media[]; children: ReactNode }) {
  const t = useTranslations("lightbox");
  const dialog = useRef<HTMLDialogElement>(null);
  const lenis = useLenis();
  const [index, setIndex] = useState<number | null>(null);
  const [dir, setDir] = useState(1);

  const open = (i: number) => {
    setDir(1);
    setIndex(i);
    dialog.current?.showModal();
    lenis.current?.stop();
  };
  const step = (by: number) => {
    setDir(by);
    setIndex((i) => (i === null ? i : (i + by + items.length) % items.length));
  };

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      setIndex(null);
      lenis.current?.start();
    };
    el.addEventListener("close", onClose);
    return () => el.removeEventListener("close", onClose);
  }, [lenis]);

  const item = index === null ? null : items[index];

  return (
    <LightboxContext.Provider value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-label={t("viewer")}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        className="m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent p-0 text-fg backdrop:bg-bg/95 backdrop:backdrop-blur-sm open:flex"
      >
        {item && index !== null && (
          <div className="pointer-events-none flex size-full flex-col">
            {/* Top bar */}
            <div className="shell pointer-events-auto flex h-(--nav-h) shrink-0 items-center justify-between">
              <p className="text-label tabular-nums" aria-live="polite">
                {pad(index + 1)} <span className="text-muted">/ {pad(items.length)}</span>
              </p>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="text-label inline-flex min-h-11 items-center gap-2 px-2"
                autoFocus
              >
                {t("close")} <X aria-hidden strokeWidth={1.5} className="size-4" />
              </button>
            </div>

            {/* Image, fitted to the space left by the bars */}
            <div className="flex min-h-0 flex-1 items-center justify-center px-4 md:px-24">
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.figure
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -40 }}
                  transition={{ duration: 0.3, ease: EASE_OUT }}
                  className="pointer-events-auto flex max-h-full w-full flex-col items-center"
                >
                  <div
                    className="relative w-full border border-line"
                    style={{
                      aspectRatio: item.ratio,
                      maxWidth: `min(1400px, calc((100dvh - var(--nav-h) - 9rem) * ${item.ratio}))`,
                    }}
                  >
                    <ProjectMedia media={item} sizes="100vw" />
                  </div>
                  <figcaption className="text-label mt-4 text-center text-muted">{item.alt}</figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            {/* Prev / next */}
            {items.length > 1 && (
              <div className="shell pointer-events-auto flex h-20 shrink-0 items-center justify-center gap-2">
                {[
                  { label: t("prev"), by: -1, Icon: ArrowLeft },
                  { label: t("next"), by: 1, Icon: ArrowRight },
                ].map(({ label, by, Icon }) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    onClick={() => step(by)}
                    className="flex size-12 items-center justify-center rounded-full border border-line transition-colors duration-200 hover:border-fg"
                  >
                    <Icon aria-hidden strokeWidth={1.5} className="size-4" />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </dialog>
    </LightboxContext.Provider>
  );
}

/** Wraps any media so clicking (or Enter) opens it in the lightbox. */
export function LightboxTrigger({
  index,
  label,
  className,
  children,
}: {
  index: number;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const t = useTranslations("lightbox");
  const open = useContext(LightboxContext);
  return (
    <button
      type="button"
      onClick={() => open(index)}
      className={cn("group/lb relative block w-full text-left", className)}
    >
      {children}
      <span className="sr-only">{t("open", { label })}</span>
      <span
        aria-hidden
        className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full border border-line bg-bg/80 opacity-0 transition-opacity duration-200 group-hover/lb:opacity-100 group-focus-visible/lb:opacity-100"
      >
        <Maximize2 strokeWidth={1.5} className="size-3.5" />
      </span>
    </button>
  );
}
