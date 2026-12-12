"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { cn } from "@/lib/utils";

/**
 * The email as a big button: click copies it and shows a toast.
 * If the clipboard is blocked it falls back to opening the mail app.
 * The toast is announced politely to screen readers.
 */
export function CopyEmail({
  email,
  className,
  compact = false,
}: {
  email: string;
  className?: string;
  /** Just a small "Copy" button, no icon and no address (the footer shows the address as a mailto link) */
  compact?: boolean;
}) {
  const t = useTranslations("common");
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
        {compact ? <span className="sr-only">{t("copyEmail")}</span> : <span lang="en" className="link-draw break-all">{email}</span>}
        <span
          aria-hidden={compact || undefined}
          className={cn(
            "inline-flex shrink-0 items-center gap-2 text-muted transition-colors duration-150 group-hover/copy:text-accent-ink group-focus-visible/copy:text-accent-ink",
            compact ? "text-meta underline decoration-line underline-offset-4" : "text-label",
          )}
        >
          {!compact &&
            (copied ? <Check aria-hidden strokeWidth={1.5} className="size-3.5" /> : <Copy aria-hidden strokeWidth={1.5} className="size-3.5" />)}
          {copied ? t("copied") : t("copy")}
        </span>
      </button>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-(--z-nav) flex justify-center px-4">
        {/* CSS-only toast (opacity + transform, 250ms; no movement with reduced motion) */}
        <p
          className={cn(
            "text-label flex items-center gap-3 rounded-full border border-line bg-(--glass-strong) px-5 py-3 text-fg shadow-(--shadow-3d) backdrop-blur-xl transition-[opacity,translate] duration-250 ease-out motion-reduce:translate-y-0",
            copied ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
          )}
        >
          {copied && (
            <>
              <Check aria-hidden strokeWidth={1.5} className="size-4 text-accent-ink" />
              {t("emailCopied")}
            </>
          )}
        </p>
      </div>
    </>
  );
}
