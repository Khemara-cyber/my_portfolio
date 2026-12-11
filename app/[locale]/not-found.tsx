import { ArrowLeft } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { ButtonLink } from "@/components/ui/Button";

/** 404: says so plainly and offers the way home. */
export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section aria-labelledby="nf-title" className="shell page-top flex min-h-[70svh] flex-col justify-center pb-(--section-y)">
      <title>{t("title")}</title>
      <p className="text-label text-muted">404</p>
      <h1 id="nf-title" className="text-section mt-6">
        {t("title")}
      </h1>
      <p className="text-body mt-6 max-w-[48ch] text-muted">{t("body")}</p>
      <div className="mt-8">
        <ButtonLink href="/" icon={<ArrowLeft />}>
          {t("back")}
        </ButtonLink>
      </div>
    </section>
  );
}
