import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page not found" };

/** 404: says so plainly and offers the way home. */
export default function NotFound() {
  return (
    <section aria-labelledby="nf-title" className="shell page-top flex min-h-[70svh] flex-col justify-center pb-(--section-y)">
      <p className="text-label text-muted">404</p>
      <h1 id="nf-title" className="text-section mt-6">
        Page not found
      </h1>
      <p className="text-body mt-6 max-w-[48ch] text-muted">The link may be old, or the page has moved.</p>
      <div className="mt-8">
        <ButtonLink href="/" icon={<ArrowLeft />}>
          Back to home
        </ButtonLink>
      </div>
    </section>
  );
}
