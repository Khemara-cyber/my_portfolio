import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { projects } from "@/data/projects";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Page not found" };

/** 404 for unknown URLs and missing case studies. Says so, and points the way back. */
export default function NotFound() {
  const links = [...site.nav, ...projects.map((p) => ({ label: p.name, href: `/work/${p.slug}` }))];

  return (
    <section aria-labelledby="nf-title" className="shell page-top pb-(--section-y)">
      <p className="text-sm text-muted">Error 404</p>
      <h1 id="nf-title" className="text-display-xl mt-4">
        Page not found
      </h1>
      <p className="mt-6 max-w-[44ch] text-muted">The link may be old, or the page has moved.</p>
      <div className="mt-10">
        <ButtonLink href="/">Back to home</ButtonLink>
      </div>
      <nav aria-label="Site pages" className="mt-16">
        <ul className="flex flex-wrap gap-x-6">
          {links.map((l) => (
            <li key={l.href}>
              <TransitionLink href={l.href} className="u-link inline-flex min-h-11 items-center">
                {l.label}
              </TransitionLink>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
