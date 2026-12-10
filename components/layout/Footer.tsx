import { BackToTop } from "@/components/ui/BackToTop";
import { KhmerDivider } from "@/components/ui/KhmerOrnament";
import { activeSocials, publicEmail, site } from "@/data/site";

/** One quiet row. The Khmer line ornament appears here and nowhere else. */
export function Footer() {
  return (
    <footer className="shell pb-8">
      <KhmerDivider />
      <div className="mt-8 flex flex-col gap-6 text-sm md:flex-row md:items-center md:justify-between">
        <p className="text-muted">
          {site.name.full} &copy; {site.copyrightYear}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {publicEmail && (
            <li>
              <a href={`mailto:${publicEmail}`} className="u-link inline-flex min-h-11 items-center break-all">
                {publicEmail}
              </a>
            </li>
          )}
          {activeSocials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="u-link inline-flex min-h-11 items-center">
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <BackToTop />
          </li>
        </ul>
      </div>
    </footer>
  );
}
