"use client";

import { useSyncExternalStore } from "react";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

const formatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: site.location.timeZone,
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 1000);
  return () => window.clearInterval(id);
}

/**
 * Live Phnom Penh time. Server renders "--:--" (same width, tabular
 * figures) so there is no hydration mismatch and no layout shift.
 */
export function LocalTime({ className, withZone = true }: { className?: string; withZone?: boolean }) {
  const time = useSyncExternalStore(
    subscribe,
    () => formatter.format(new Date()),
    () => "--:--",
  );

  return (
    <span className={cn("tabular-nums", className)}>
      <time suppressHydrationWarning>{time}</time>
      {withZone && <span className="text-muted"> {site.location.timeZoneLabel} (GMT+7)</span>}
    </span>
  );
}
