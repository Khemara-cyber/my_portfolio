import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { KhmerKnot } from "@/components/ui/KhmerOrnament";
import Link from "next/link";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { pad } from "@/lib/utils";

export const metadata: Metadata = { title: "Page not found" };

/** 404 for unknown URLs and missing case studies. Points the way back. */
export default function NotFound() {
  const pages = [{ label: "Home", href: "/" }, ...site.nav];

  return (
    <section aria-labelledby="nf-title" className="shell pt-[calc(var(--nav-h)+clamp(64px,12vh,144px))] pb-24 md:pb-32">
      <div className="grid-12 items-end gap-y-12">
        <div className="col-span-4 md:col-span-5 lg:col-span-7">
          <p className="text-label text-muted">(404) — Not found</p>
          <p aria-hidden className="font-display mt-6 text-[clamp(7rem,26vw,22rem)] leading-[0.8] tracking-[-0.04em] text-muted">
            404
          </p>
          {/* The Khmer line, broken off here: it draws itself once. */}
          <KhmerKnot width={240} draw className="mt-6 text-accent" />
          <h1 id="nf-title" className="text-section mt-8">
            This page wandered <em className="text-accent-ink">off</em>.
          </h1>
          <p className="mt-4 max-w-[48ch] text-muted">
            The link may be old, or the page has moved. Everything that exists is listed here.
          </p>
          <div className="mt-12">
            <ButtonLink href="/" icon={<ArrowUpRight strokeWidth={1.5} />}>
              Back to home
            </ButtonLink>
          </div>
        </div>

        <nav aria-label="Site index" className="col-span-4 md:col-span-3 lg:col-span-4 lg:col-start-9">
          <p className="text-label text-muted">Pages</p>
          <ul className="mt-2 border-t border-line">
            {pages.map((p, i) => (
              <li key={p.href} className="border-b border-line">
                <Link href={p.href} className="group/nf flex min-h-12 items-center gap-4">
                  <span aria-hidden className="text-label text-muted tabular-nums">{pad(i)}</span>
                  <span className="link-draw">{p.label}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-label mt-12 text-muted">Case studies</p>
          <ul className="mt-2 border-t border-line">
            {projects.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <Link href={`/work/${p.slug}`} className="flex min-h-12 items-center justify-between gap-4">
                  <span className="link-draw">{p.name}</span>
                  <ArrowUpRight aria-hidden strokeWidth={1.5} className="size-3.5 text-accent-ink" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
