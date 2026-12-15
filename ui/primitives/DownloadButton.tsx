"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Download } from "lucide-react";
import { DUR, EASE, exit } from "@/lib/motion";
import { buttonClass } from "@/ui/primitives/Button";

/**
 * The résumé download (Motion). Hover: the arrow drops 3px. Click: the
 * label turns to "Downloading…" for a moment (the browser does the actual
 * download), then back. The label swap is a short rise + fade.
 */
export function DownloadButton({
  href,
  download,
  label,
  busyLabel,
  srHint,
}: {
  href: string;
  download?: string | boolean;
  label: string;
  busyLabel: string;
  srHint?: string;
}) {
  const [busy, setBusy] = useState(false);
  const timer = useRef(0);
  const reduced = useReducedMotion();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const swap = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 6 },
        animate: { opacity: 1, y: 0, transition: { duration: DUR.small, ease: EASE.out } },
        exit: { opacity: 0, y: -6, transition: { duration: exit(DUR.small), ease: EASE.exit } },
      };

  return (
    <a
      href={href}
      download={download === true ? "" : download || undefined}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        setBusy(true);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setBusy(false), 1400);
      }}
      className={buttonClass("primary", "grid grid-cols-[auto_auto]")}
    >
      <span className="grid">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.span key={busy ? "busy" : "idle"} className="col-start-1 row-start-1" {...swap}>
            {busy ? busyLabel : label}
          </motion.span>
        </AnimatePresence>
        {/* Reserves the wider label's width: nothing shifts */}
        <span aria-hidden className="invisible col-start-1 row-start-1">
          {busyLabel.length > label.length ? busyLabel : label}
        </span>
      </span>
      <Download aria-hidden strokeWidth={2} className="size-4.5 transition-transform duration-(--dur-micro) ease-out group-hover/btn:translate-y-[3px]" />
      <span role="status" className="sr-only">
        {busy ? busyLabel : ""}
      </span>
      {srHint && <span className="sr-only"> {srHint}</span>}
    </a>
  );
}
