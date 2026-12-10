"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * The email as a button: click copies it and shows a toast.
 * If the clipboard is blocked it falls back to opening the mail app.
 * The toast is announced politely to screen readers.
 */
export function CopyEmail({ email, className }: { email: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={copy}
        className={cn("group/copy inline-flex min-h-11 max-w-full items-center gap-4 text-left", className)}
      >
        <span className="u-link break-all">{email}</span>
        <span className="text-label inline-flex shrink-0 items-center gap-1.5 text-muted transition-colors duration-150 group-hover/copy:text-accent-ink group-focus-visible/copy:text-accent-ink">
          {copied ? <Check aria-hidden strokeWidth={1.25} className="size-3.5" /> : <Copy aria-hidden strokeWidth={1.25} className="size-3.5" />}
          {copied ? "Copied" : "Copy"}
        </span>
      </button>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-(--z-overlay) flex justify-center px-4">
        <AnimatePresence>
          {copied && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE_OUT }}
              className="text-label flex items-center gap-3 rounded-xs border border-line bg-surface px-4 py-3 text-fg"
            >
              Email copied to clipboard
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
