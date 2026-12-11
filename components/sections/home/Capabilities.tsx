import { capabilities } from "@/data/skills";
import { pad } from "@/lib/utils";

/**
 * Capabilities — an editorial table, not cards: title, description and
 * tools read left to right.
 */
export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-title" data-spine-section className="shell section-y">
      <div className="grid-12 gap-y-6">
        <p className="text-label col-span-4 text-muted md:col-span-8 lg:col-span-2">Capabilities</p>
        <h2 id="capabilities-title" className="text-section col-span-4 max-w-[18ch] md:col-span-8 lg:col-span-9">
          From the interface down to the <em>database</em>.
        </h2>
      </div>

      <ul className="mt-16 md:mt-24">
        {capabilities.map((cap, i) => (
          <li key={cap.title} className="relative">
            <span aria-hidden className="absolute inset-x-0 top-0 h-px bg-line" />
            <div className="grid-12 gap-y-6 py-12 md:py-16">
              <div className="col-span-4 flex items-baseline gap-4 md:col-span-3 lg:col-span-4">
                <span className="text-label text-muted">{pad(i + 1)}</span>
                <h3 className="text-subsection">{cap.title}</h3>
              </div>
              <div className="col-span-4 md:col-span-5 lg:col-span-4">
                <p className="max-w-[44ch] text-muted">{cap.description}</p>
              </div>
              <div className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-3 lg:col-start-10">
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
              </div>
            </div>
          </li>
        ))}
        <li aria-hidden className="h-px bg-line" />
      </ul>
    </section>
  );
}
