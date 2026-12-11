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
 * (unset ones are left out). Each sits in a 44×44 tap area, muted at rest,
 * full text colour on hover or keyboard focus (150ms).
 */
export function SocialIcons({ className, size = "md" }: { className?: string; size?: "sm" | "md" }) {
  const t = useTranslations("common");
  if (activeSocials.length === 0) return null;
  return (
    <ul className={cn("-ml-3 flex flex-wrap", className)}>
      {activeSocials.map(({ label, href }) => {
        const Icon = ICONS[label];
        return (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} ${t("newTab")}`}
              className="flex size-11 items-center justify-center rounded-xs text-muted transition-colors duration-150 hover:text-fg focus-visible:text-fg"
            >
              <Icon aria-hidden className={size === "sm" ? "size-4" : "size-5"} />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
