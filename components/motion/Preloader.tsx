import { InlineScript } from "@/components/ui/InlineScript";
import { KhmerMotif } from "@/components/ui/KhmerOrnament";
import { site } from "@/data/site";
import { PRELOADER_ID, preloaderScript } from "@/lib/intro";

/**
 * First-visit preloader (Server Component — no React needed to run it).
 * The screen is rendered twice, once per half, so when the halves part
 * the ornament and counter tear cleanly along the middle.
 *
 * Visibility comes from <html data-preloader> (set by the head script);
 * the timeline is the inline script in lib/intro.ts.
 */
export function Preloader() {
  return (
    <>
      <div id={PRELOADER_ID} aria-hidden className="preloader fixed inset-0 z-(--z-preloader) cursor-pointer">
        <div data-half="top" className="absolute inset-x-0 top-0 h-1/2 overflow-hidden bg-bg">
          <PreloaderScreen />
        </div>
        <div data-half="bottom" className="absolute inset-x-0 bottom-0 h-1/2 overflow-hidden bg-bg">
          <div className="absolute inset-x-0 bottom-0">
            <PreloaderScreen />
          </div>
        </div>
      </div>
      <InlineScript html={preloaderScript} />
    </>
  );
}

/** One full-viewport composition; each half shows its part of it. */
function PreloaderScreen() {
  return (
    <div className="shell relative flex h-dvh flex-col justify-between py-6 md:py-8">
      <div className="text-label flex justify-between gap-6 text-muted">
        <span>
          {site.name.full}
          <br />
          Portfolio &copy; {site.copyrightYear}
        </span>
        <span className="text-right">
          {site.location.city}, {site.location.countryCode}
          <br />
          {site.location.coordinates}
        </span>
      </div>

      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center">
        <KhmerMotif drawable strokeWidth={0.5} size="h-auto w-[min(72vw,420px)]" className="text-accent" />
      </div>

      <div className="flex items-end justify-between gap-6">
        <span className="text-label text-muted">Click or press any key to skip</span>
        {/* Text is driven by the inline script before hydration */}
        <span
          data-counter
          suppressHydrationWarning
          className="font-mono text-[clamp(2.5rem,7vw,5rem)] leading-none tracking-[-0.04em] text-fg tabular-nums"
        >
          000
        </span>
      </div>
    </div>
  );
}
