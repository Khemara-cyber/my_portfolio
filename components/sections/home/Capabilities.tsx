import { capabilities } from "@/data/skills";

/**
 * Frontend / Backend / Tools. A tinted band of smaller type between the
 * two project sections. Each column shares rows with its neighbours
 * (subgrid), so labels, descriptions and lists line up across columns.
 * No icons, levels or percentages.
 */
export function Capabilities() {
  return (
    <section aria-labelledby="capabilities-title" className="bg-surface">
      <div className="shell grid-12 section-y-tight gap-y-10">
        <h2 id="capabilities-title" className="text-h2 col-span-4 md:col-span-8 lg:col-span-3">
          What I work with
        </h2>
        <div className="col-span-4 grid gap-10 md:col-span-8 md:grid-cols-3 md:gap-x-8 md:gap-y-0 lg:col-span-9">
          {capabilities.map((c) => (
            <div key={c.title} className="border-t border-line pt-5 md:row-span-4 md:grid md:grid-rows-subgrid md:gap-y-0">
              <h3 className="text-label text-muted">{c.title}</h3>
              <p className="mt-3 max-w-[34ch] text-[0.9375rem] leading-[1.55] text-muted">{c.description}</p>
              <ul className="mt-5 flex flex-col gap-1.5 text-base">
                {c.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {c.also ? (
                <p className="mt-5 text-[0.8125rem] text-muted">
                  {c.also.label}: {c.also.items.join(", ")}
                </p>
              ) : (
                <span aria-hidden />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
