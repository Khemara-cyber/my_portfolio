import type { WireframeKind } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Blueprint stand-in for a missing screenshot: the layout of the real
 * screen drawn in hairlines, captioned "Layout sketch" so it never
 * passes for a real screenshot. Fluid (percent-based) so it fills any box —
 * a 16:10 card or a full-screen zoom frame — without distortion.
 */
import { useTranslations } from "next-intl";

export function Wireframe({ kind, label, className }: { kind: WireframeKind; label: string; className?: string }) {
  const t = useTranslations("common");
  return (
    <div aria-hidden className={cn("absolute inset-0 overflow-hidden bg-surface", className)}>
      {kind === "dashboard" && <Dashboard />}
      {kind === "exam" && <Exam />}
      {kind === "store" && <Store />}
      <span className="text-label absolute bottom-[3%] left-[3%] bg-surface px-1 text-micro text-muted">
        {t("sketch")} · {label}
      </span>
    </div>
  );
}

const bar = "rounded-xs bg-line";

function Lines({ n, className }: { n: number; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-[14%]", className)}>
      {Array.from({ length: n }, (_, i) => (
        <span key={i} className={cn(bar, "h-1.5")} style={{ width: `${88 - ((i * 23) % 45)}%` }} />
      ))}
    </div>
  );
}

function Dashboard() {
  return (
    <div className="absolute inset-0 flex">
      <aside className="flex w-[18%] flex-col gap-[8%] border-r border-line p-[3%]">
        <span className={cn(bar, "h-2.5 w-1/2 bg-muted/40")} />
        <Lines n={6} className="h-1/3" />
      </aside>
      <div className="flex flex-1 flex-col gap-[3%] p-[3%]">
        <div className="flex h-[16%] gap-[3%]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-1 flex-col justify-between border border-line p-[4%]">
              <span className={cn(bar, "h-1.5 w-1/2")} />
              <span className={cn("h-2.5 w-2/3 rounded-xs", i === 0 ? "bg-accent" : "bg-muted/40")} />
            </div>
          ))}
        </div>
        <div className="relative flex-1 border border-line">
          <svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-[6%] size-[88%] overflow-visible">
            <polyline
              points="0,32 12,28 24,30 36,20 48,23 60,14 72,17 84,8 100,10"
              fill="none"
              className="stroke-accent"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="0,36 14,34 28,35 42,30 56,31 70,26 84,27 100,22"
              fill="none"
              className="stroke-muted/50"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </div>
        <div className="flex h-[22%] flex-col justify-between">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-[4%] border-b border-line pb-[1%]">
              <span className="size-2 rounded-full bg-line" />
              <span className={cn(bar, "h-1.5 w-1/4")} />
              <span className={cn(bar, "ml-auto h-1.5 w-[12%]")} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Exam() {
  return (
    <div className="absolute inset-0 flex flex-col">
      <div className="flex h-[10%] items-center justify-between border-b border-line px-[4%]">
        <span className={cn(bar, "h-2 w-[14%] bg-muted/40")} />
        <span className="h-[44%] w-[10%] border border-accent" />
      </div>
      <div className="flex flex-1 items-center justify-center p-[4%]">
        <div className="flex h-full w-[62%] flex-col gap-[6%] border border-line p-[4%]">
          <span className={cn(bar, "h-1.5 w-[18%] bg-accent/70")} />
          <Lines n={2} className="h-[10%]" />
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className={cn("flex flex-1 items-center gap-[4%] border px-[4%]", i === 1 ? "border-accent" : "border-line")}
            >
              <span className={cn("size-2.5 rounded-full border", i === 1 ? "border-accent bg-accent" : "border-line")} />
              <span className={cn(bar, "h-1.5")} style={{ width: `${40 + i * 9}%` }} />
            </div>
          ))}
        </div>
      </div>
      <div className="mx-[4%] mb-[6%] h-1 bg-line">
        <span className="block h-full w-[40%] bg-accent" />
      </div>
    </div>
  );
}

function Store() {
  return (
    <div className="absolute inset-0 flex flex-col gap-[4%] p-[3%]">
      <div className="flex h-[7%] items-center justify-between">
        <span className={cn(bar, "h-2 w-[12%] bg-muted/40")} />
        <div className="flex w-[30%] justify-end gap-[10%]">
          {[0, 1, 2].map((i) => (
            <span key={i} className={cn(bar, "h-1.5 w-[22%]")} />
          ))}
        </div>
      </div>
      <div className="flex h-[30%] items-end border border-line p-[3%]">
        <div className="flex w-[40%] flex-col gap-[10%]">
          <span className={cn(bar, "h-2.5 w-full bg-muted/40")} />
          <span className={cn(bar, "h-2.5 w-2/3 bg-muted/40")} />
          <span className="mt-[4%] h-3 w-1/3 bg-accent" />
        </div>
      </div>
      <div className="grid flex-1 grid-cols-4 gap-[3%]">
        {Array.from({ length: 8 }, (_, i) => (
          <div key={i} className="flex flex-col gap-[8%]">
            <span className="flex-1 border border-line bg-line/30" />
            <span className={cn(bar, "h-1.5 w-3/4")} />
          </div>
        ))}
      </div>
    </div>
  );
}
