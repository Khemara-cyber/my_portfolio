"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Phnom_Penh" });

/**
 * The time in Phnom Penh right now (HH:MM, 24h), updated every 10 seconds.
 * Rendered only in the browser (the server's clock would be stale in the
 * cached HTML), with a fixed-width placeholder so nothing shifts.
 */
export function LocalTime({ className }: { className?: string }) {
  const [now, setNow] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setNow(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 10_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <time lang="en" className={className} suppressHydrationWarning>
      {now ?? "--:--"}
    </time>
  );
}
