import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function Logo({ className, onNavigate }: { className?: string; onNavigate?: () => void }) {
  const t = useTranslations("common");
  return (
    <Link
      href="/"
      onNavigate={onNavigate}
      className={cn("group/logo inline-flex min-h-11 items-center gap-2", className)}
    >
      <span lang="en" className="font-display text-[1.75rem] leading-none tracking-[-0.02em] transition-colors duration-150 group-hover/logo:text-accent-ink">
        {site.name.short}
      </span>
      <span className="sr-only">{t("homeSuffix")}</span>
    </Link>
  );
}
