import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";

/** 404: a big extruded "404" floating in the light, then the way home. */
export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section aria-labelledby="nf-title" className="shell page-top relative flex min-h-[70svh] flex-col items-center justify-center pb-(--section-y) text-center">
      <div aria-hidden className="glow absolute top-1/2 left-1/2 aspect-square w-[min(640px,110vw)] -translate-1/2 opacity-70" />
      <title>{t("title")}</title>
      <p lang="en" className="extrude font-display relative text-[clamp(5.5rem,18vw,12rem)] leading-none font-bold tracking-[-0.05em] text-sand">
        404
      </p>
      <h1 id="nf-title" className="text-section relative mt-4">
        {t("title")}
      </h1>
      <p className="text-body relative mt-6 max-w-[48ch] text-muted">{t("body")}</p>
      <div className="relative mt-8">
        <ButtonLink href="/" icon={<ArrowLeft />}>
          {t("back")}
        </ButtonLink>
      </div>
    </section>
  );
}
