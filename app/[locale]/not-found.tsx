import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/ui/primitives/Button";
import { Light } from "@/ui/primitives/Light";

/** 404: an empty stage. The number in the light, then the way home. */
export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section aria-labelledby="nf-title" className="shell relative isolate flex min-h-svh flex-col items-center justify-center py-[calc(var(--nav-h)+3rem)] text-center">
      <title>{t("title")}</title>
      <Light strong className="top-1/2 left-1/2 w-[min(760px,130vw)] -translate-1/2" />
      <p aria-hidden lang="en" className="font-display text-[clamp(7rem,24vw,16rem)] leading-none font-bold tracking-[-0.06em] text-fg">
        404
      </p>
      <h1 id="nf-title" className="text-h2 mt-2">
        {t("title")}
      </h1>
      <p className="text-lead mt-5 max-w-[40ch] text-muted">{t("body")}</p>
      <div className="mt-10">
        <ButtonLink href="/" icon={<ArrowLeft />}>
          {t("back")}
        </ButtonLink>
      </div>
    </section>
  );
}
