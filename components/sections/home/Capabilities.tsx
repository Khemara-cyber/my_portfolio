import { InView } from "@/components/motion/InView";
import { capabilities } from "@/data/skills";
import { pad } from "@/lib/utils";

/**
 * (05) Capabilities — an editorial table, not cards. Each row: the rule
 * draws in, then title → description → tools follow left to right, so the
 * eye reads the row in the same order it appears.
 */
export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-title" className="shell section-y">
      <div className="grid-12 gap-y-6">
        <p className="text-label col-span-4 text-muted md:col-span-8 lg:col-span-2">(05) — Capabilities</p>
        <h2 id="capabilities-title" className="text-h1 col-span-4 max-w-[18ch] md:col-span-8 lg:col-span-9">
          From the interface down to the <em>database</em>.
        </h2>
      </div>

      <ul className="mt-16 md:mt-24">
        {capabilities.map((cap, i) => (
          <li key={cap.title} className="relative">
            <InView variant="line" className="absolute inset-x-0 top-0 h-px bg-line" />
            <div className="grid-12 gap-y-6 py-10 md:py-14">
              <InView className="col-span-4 flex items-baseline gap-4 md:col-span-3 lg:col-span-4">
                <span className="text-label text-muted">{pad(i + 1)}</span>
                <h3 className="text-h2">{cap.title}</h3>
              </InView>
              <InView delay={0.08} className="col-span-4 md:col-span-5 lg:col-span-4">
                <p className="max-w-[44ch] text-muted">{cap.description}</p>
              </InView>
              <InView delay={0.16} className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-3 lg:col-start-10">
                <ul className="flex flex-col gap-1">
                  {cap.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {cap.also && (
                  <p className="mt-4 text-sm text-muted">
                    <span className="text-label">{cap.also.label}: </span>
                    {cap.also.items.join(", ")}
                  </p>
                )}
              </InView>
            </div>
          </li>
        ))}
        <li aria-hidden className="h-px bg-line" />
      </ul>
    </section>
  );
}
