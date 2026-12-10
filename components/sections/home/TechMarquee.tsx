import type { CSSProperties } from "react";
import { techMarquee } from "@/data/skills";
import { cn } from "@/lib/utils";

/** Small Khmer-lattice diamond used as the separator */
function Diamond() {
  return (
    <svg aria-hidden viewBox="0 0 12 12" className="size-[0.32em] shrink-0 text-accent">
      <path d="M6 0 L12 6 L6 12 L0 6 Z" fill="none" stroke="currentColor" strokeWidth="1.2" vectorEffect="non-scaling-stroke" />
      <path d="M6 4 L8 6 L6 8 L4 6 Z" fill="currentColor" />
    </svg>
  );
}

/**
 * Two rows moving in opposite directions. Row one is large serif, row two
 * small mono — similar motion, contrasting texture. Pauses on hover.
 * Screen readers get one plain list instead of the moving copies.
 */
export function TechMarquee() {
  const [rowA, rowB] = techMarquee;
  const all = Array.from(new Set([...rowA, ...rowB]));

  return (
    <section aria-label="Technologies" className="marquee overflow-hidden border-y border-line py-10 md:py-14">
      <ul className="sr-only">
        {all.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
      <Row items={rowA} duration={34} className="text-h1 italic" />
      <Row items={rowB} duration={40} reverse className="text-label mt-6 text-[clamp(0.875rem,1.4vw,1.125rem)] text-muted md:mt-8" />
    </section>
  );
}

function Row({ items, duration, reverse, className }: { items: string[]; duration: number; reverse?: boolean; className?: string }) {
  // Repeat the set so one copy is always wider than a 1920px screen.
  const sequence = [...items, ...items];

  return (
    <div aria-hidden className={cn("flex", className)}>
      <div
        className="marquee-track"
        data-direction={reverse ? "reverse" : undefined}
        style={{ "--marquee-duration": `${duration}s` } as CSSProperties}
      >
        {[1, 2].map((copy) => (
          <div key={copy} data-copy={copy} className="flex shrink-0 items-center">
            {sequence.map((item, i) => (
              <span key={i} data-repeat={i >= items.length || undefined} className="flex items-center whitespace-nowrap">
                <span className="px-[0.45em]">{item}</span>
                <Diamond />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
