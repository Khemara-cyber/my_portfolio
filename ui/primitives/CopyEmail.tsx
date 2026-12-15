"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslations } from "next-intl";
import { toast } from "@/ui/primitives/Toaster";
import { cn } from "@/lib/utils";

/**
 * The email as a big button: click copies it, the copy icon morphs into a
 * check (scale + fade) and a small "Copied" toast shows for 1.5s. If the clipboard is blocked it
 * falls back to opening the mail app.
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
      toast(t("emailCopied"), "success", 1500);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className={cn("group/copy inline-flex min-h-11 max-w-full flex-wrap items-center gap-x-4 gap-y-1 text-left", className)}
    >
      {compact ? <span className="sr-only">{t("copyEmail")}</span> : <span lang="en" className="link-draw whitespace-nowrap">{email}</span>}
      <span
        aria-hidden={compact || undefined}
        className={cn(
          "inline-flex shrink-0 items-center gap-2 text-muted transition-colors duration-(--dur-micro) group-hover/copy:text-accent-text group-focus-visible/copy:text-accent-text",
          compact ? "text-meta underline decoration-border-strong underline-offset-4" : "text-label",
        )}
      >
        {!compact && (
          <span className="relative size-3.5">
            <Copy
              aria-hidden
              strokeWidth={1.75}
              className={cn("absolute inset-0 size-3.5 transition-[opacity,scale] duration-(--dur-small)", copied && "scale-50 opacity-0")}
            />
            <Check
              aria-hidden
              strokeWidth={2}
              className={cn("absolute inset-0 size-3.5 text-accent-text transition-[opacity,scale] duration-(--dur-small)", !copied && "scale-50 opacity-0")}
            />
          </span>
        )}
        {copied ? t("copied") : t("copy")}
      </span>
    </button>
  );
}
