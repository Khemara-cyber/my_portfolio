import { KhmerMotif } from "@/components/ui/KhmerOrnament";

/** Stand-in for the missing portrait: hairline frame, ornament, TODO label. */
export function PortraitPlaceholder({ label }: { label: string }) {
  return (
    <div aria-hidden className="absolute inset-0 flex flex-col items-center justify-center gap-6 bg-surface">
      <span className="absolute inset-[6%] border border-line" />
      <KhmerMotif size="h-auto w-[40%]" className="text-line" />
      <span className="text-label absolute bottom-[3%] left-[3%] bg-surface px-1 text-[0.625rem] text-muted">
        [TODO] {label}
      </span>
    </div>
  );
}
