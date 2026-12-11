import { ScrollHighlight } from "@/components/motion/ScrollHighlight";
import { ArrowLink } from "@/components/ui/ArrowLink";
import { site } from "@/data/site";
import { emphasisWords } from "@/lib/text";

/** How I work, in one paragraph. Words light up as it scrolls past. */
export function Statement() {
  return (
    <section aria-label="About" className="shell section-y">
      <ScrollHighlight words={emphasisWords(site.statement)} className="text-statement max-w-[34ch]" />
      <ArrowLink href="/about" className="mt-8">
        More about me
      </ArrowLink>
    </section>
  );
}
