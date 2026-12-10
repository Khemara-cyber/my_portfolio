import { cn } from "@/lib/utils";

export function ScrollCue({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div aria-hidden className={cn("text-label flex items-center gap-4 text-muted", className)} style={style}>
      <span className="relative h-12 w-px overflow-hidden bg-line">
        <span className="scroll-cue-bar absolute inset-x-0 top-0 h-1/3 bg-fg" />
      </span>
      Scroll
    </div>
  );
}
