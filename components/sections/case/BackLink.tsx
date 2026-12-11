"use client";

import { useSyncExternalStore } from "react";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { navOrigin } from "@/lib/nav-origin";

/**
 * Back to the list this case study was opened from. A real navigation (not
 * history.back), so the preview frame and title morph back into place.
 */
export function BackLink({ slug }: { slug: string }) {
  const t = useTranslations("caseStudy");
  const origin = useSyncExternalStore(navOrigin.subscribe, navOrigin.get, navOrigin.server);
  const href = origin === "/" ? `/#project-${slug}` : "/work";
  return (
    <Link href={href} className="text-label group/back inline-flex min-h-11 items-center gap-2 text-muted hover:text-fg">
      <ArrowLeft
        aria-hidden
        strokeWidth={1.5}
        className="size-3.5 transition-transform duration-150 ease-out group-hover/back:-translate-x-0.5"
      />
      {origin === "/" ? t("backHome") : t("allWork")}
    </Link>
  );
}
