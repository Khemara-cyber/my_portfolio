import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations("common");
  return (
    <a
      href="#content"
      className="text-label fixed top-4 left-4 z-(--z-overlay) -translate-y-24 rounded-xs bg-accent px-4 py-3 text-on-accent transition-transform duration-(--dur-small) focus:translate-y-0"
    >
      {t("skipToContent")}
    </a>
  );
}
