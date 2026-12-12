import type { IconType } from "react-icons";
import { FaLinkedin } from "react-icons/fa";
import { SiFacebook, SiGithub, SiInstagram, SiTelegram } from "react-icons/si";
import { useTranslations } from "next-intl";
import { activeSocials, type SocialNetwork } from "@/data/site";
import { cn } from "@/lib/utils";

const ICONS: Record<SocialNetwork, IconType> = {
  Facebook: SiFacebook,
  Instagram: SiInstagram,
  Telegram: SiTelegram,
  LinkedIn: FaLinkedin,
  GitHub: SiGithub,
};

/**
 * Monochrome brand icons for the social links that are set in data/site.ts
 * (unset ones are left out). 44×44, muted at rest, full text colour on
 * hover or keyboard focus. `round`: round glass buttons with a coral edge on hover.
 */
export function SocialIcons({ className, size = "md", round = false }: { className?: string; size?: "sm" | "md"; round?: boolean }) {
  const t = useTranslations("common");
  if (activeSocials.length === 0) return null;
  return (
    <ul className={cn("flex flex-wrap", round ? "gap-2" : "-ml-3", className)}>
      {activeSocials.map(({ label, href }) => {
        const Icon = ICONS[label];
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} ${t("newTab")}`}
              className={cn(
                round
                  ? "icon-btn"
                  : "flex size-11 items-center justify-center rounded-full text-muted transition-colors duration-200 hover:text-fg focus-visible:text-fg",
              )}
            >
              <Icon aria-hidden className={size === "sm" || round ? "size-4" : "size-5"} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
