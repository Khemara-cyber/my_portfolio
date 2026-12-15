import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { AfterDigits } from "@/features/not-found/after-digits";
import { NotFoundDigits } from "@/features/not-found/not-found-digits";
import { ButtonLink } from "@/components/ui/button";
import { Light } from "@/components/ui/light";

/** 404: an empty stage. The number in the light, then the way home. */
export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section data-page="404" aria-labelledby="nf-title" className="shell relative isolate flex min-h-svh flex-col items-center justify-center py-[calc(var(--nav-h)+3rem)] text-center">
      <title>{t("title")}</title>
      <Light strong className="top-1/2 left-1/2 w-[min(760px,130vw)] -translate-1/2" />
      <NotFoundDigits className="font-display text-[clamp(7rem,24vw,16rem)] leading-none font-bold tracking-[-0.06em] text-fg" />
      <AfterDigits className="flex flex-col items-center">
        <h1 id="nf-title" className="text-h2 mt-2">
          {t("title")}
        </h1>
        <p className="text-lead mt-5 max-w-[40ch] text-muted">{t("body")}</p>
        <div className="mt-10">
          <ButtonLink href="/" icon={<ArrowLeft />}>
            {t("back")}
          </ButtonLink>
        </div>
      </AfterDigits>
    </section>
  );
}
