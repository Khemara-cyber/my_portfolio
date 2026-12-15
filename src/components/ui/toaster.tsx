"use client";

import { useEffect, useSyncExternalStore } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, CircleAlert } from "lucide-react";
import { DUR, EASE, exit } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Toasts: `toast("Email copied")` from anywhere on the client.
 * They slide up 16px and fade in (DUR.small), stack newest at the bottom,
 * and leave after 2.5s (or `lifetime` ms), faster than they came. At most
 * three.
 * Announced politely to screen readers. Reduced motion: fade only.
 */
type Toast = { id: number; text: string; tone: "success" | "error" };

let items: Toast[] = [];
let nextId = 1;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const EMPTY: Toast[] = [];

const LIFETIME = 2500;

export function toast(text: string, tone: Toast["tone"] = "success", lifetime = LIFETIME) {
  const id = nextId++;
  items = [...items.filter((t) => t.text !== text), { id, text, tone }].slice(-3);
  emit();
  window.setTimeout(() => {
    items = items.filter((t) => t.id !== id);
    emit();
  }, lifetime);
}

export function Toaster() {
  const list = useSyncExternalStore(subscribe, () => items, () => EMPTY);
  const reduced = useReducedMotion();

  // Clear on unmount (hot reload)
  useEffect(() => () => void (items = []), []);

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 bottom-6 z-(--z-toast) flex flex-col items-center gap-2 px-4"
    >
      <AnimatePresence initial={false}>
        {list.map((t) => (
          <motion.p
            key={t.id}
            layout={!reduced}
            initial={{ opacity: 0, y: reduced ? 0 : 16 }}
            animate={{ opacity: 1, y: 0, transition: { duration: DUR.small, ease: EASE.out } }}
            exit={{ opacity: 0, y: reduced ? 0 : 8, transition: { duration: exit(DUR.small), ease: EASE.exit } }}
            className={cn(
              "flex items-center gap-3 rounded-full border border-border bg-surface px-5 py-3 text-ui font-medium text-fg shadow-(--shadow-pop)",
            )}
          >
            {t.tone === "success" ? (
              <Check aria-hidden strokeWidth={2} className="size-4 text-accent-text" />
            ) : (
              <CircleAlert aria-hidden strokeWidth={2} className="size-4 text-danger" />
            )}
            {t.text}
          </motion.p>
        ))}
      </AnimatePresence>
    </div>
  );
}
