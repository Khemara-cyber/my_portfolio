"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  Languages,
  Moon,
  Search,
} from "lucide-react";
import { useLenis } from "@/components/providers/smooth-scroll";
import { getProjects } from "@/content/projects";
import { usePathname, useRouter } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { rememberLocale } from "@/lib/locale-client";
import {
  activeSocials,
  cvLink,
  cvReady,
  publicEmail,
  site,
} from "@/content/site";
import { toggleTheme } from "@/lib/theme-client";
import { DUR, EASE, T, exit } from "@/lib/motion";
import { cn } from "@/lib/utils";

import { OPEN_COMMANDS } from "@/lib/commands";

type Action =
  | { type: "go"; href: string }
  | { type: "copy-email"; email: string }
  | { type: "cv" }
  | { type: "theme" }
  | { type: "open"; href: string }
  | { type: "lang"; locale: Locale };

type Command = {
  id: string;
  group: string;
  label: string;
  hint?: string;
  keywords?: string;
  icon: ReactNode;
  action: Action;
};

const icon = "size-4 shrink-0 text-muted";
const arrow = <ArrowRight className={icon} strokeWidth={1.5} />;
const github = activeSocials.find((s) => s.label === "GitHub");

type T = ReturnType<typeof useTranslations<"cmd">>;
type TCommon = ReturnType<typeof useTranslations<"common">>;

/** Everything the menu can do, in the current language. English keywords stay searchable in Khmer too. */
function buildCommands(t: T, tc: TCommon, locale: Locale): Command[] {
  const go = t("groupGo");
  const actions = t("groupActions");
  return [
    { id: "home", group: go, label: tc("home"), keywords: "home", icon: arrow, action: { type: "go", href: "/" } },
    ...[...site.nav, { key: "journey", href: "/journey" } as const, { key: "resume", href: "/resume" } as const].map((n): Command => ({
      id: n.href,
      group: go,
      label: tc(n.key),
      keywords: n.key,
      icon: arrow,
      action: { type: "go", href: n.href },
    })),
    ...getProjects(locale).map((p): Command => ({
      id: p.slug,
      group: t("groupProjects"),
      label: p.name,
      hint: t("caseStudy"),
      keywords: `${p.summary} ${p.stack.join(" ")}`,
      icon: arrow,
      action: { type: "go", href: `/work/${p.slug}` },
    })),
    ...(publicEmail
      ? [
          {
            id: "copy-email",
            group: actions,
            label: t("copyEmail"),
            hint: publicEmail,
            keywords: "mail contact email",
            icon: <Copy className={icon} strokeWidth={1.5} />,
            action: { type: "copy-email", email: publicEmail },
          } satisfies Command,
        ]
      : []),
    ...(cvReady
      ? [
          {
            id: "cv",
            group: actions,
            label: t("downloadResume"),
            hint: t("pdf"),
            keywords: "cv resume résumé",
            icon: <ArrowDown className={icon} strokeWidth={1.5} />,
            action: { type: "cv" },
          } satisfies Command,
        ]
      : []),
    {
      id: "theme",
      group: actions,
      label: t("toggleTheme"),
      hint: t("themeHint"),
      keywords: "dark light mode theme",
      icon: <Moon className={icon} strokeWidth={1.5} />,
      action: { type: "theme" },
    },
    {
      id: "lang",
      group: actions,
      label: t("switchLanguage"),
      hint: t("languageHint"),
      keywords: "language english khmer ភាសា ខ្មែរ",
      icon: <Languages className={icon} strokeWidth={1.5} />,
      action: { type: "lang", locale: locale === "en" ? "km" : "en" },
    },
    ...(github
      ? [
          {
            id: "github",
            group: actions,
            label: t("openGithub"),
            hint: t("newTab"),
            keywords: "code source github",
            icon: <ArrowUpRight className={icon} strokeWidth={1.5} />,
            action: { type: "open", href: github.href },
          } satisfies Command,
        ]
      : []),
  ];
}

/**
 * ⌘K / Ctrl+K command menu. A combobox (input + listbox) in a modal dialog:
 * type to filter, ↑/↓ to move, Enter to run, Esc to close. Focus stays in
 * the input and returns to whatever opened the menu. Opens with scale
 * 0.97 → 1 + fade (DUR.micro), closes faster; the highlight slides between
 * items (layoutId). Opacity only with reduced motion.
 */
export function CommandMenu({
  defaultOpen = false,
}: {
  defaultOpen?: boolean;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale() as Locale;
  const t = useTranslations("cmd");
  const tc = useTranslations("common");
  const COMMANDS = buildCommands(t, tc, locale);
  const lenis = useLenis();
  const [open, setOpen] = useState(defaultOpen);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [note, setNote] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  // When loaded already open, focus goes back to whatever opened it.
  const returnFocus = useRef<HTMLElement | null>(
    typeof document === "undefined"
      ? null
      : (document.activeElement as HTMLElement | null),
  );
  const listId = useId();

  const show = () => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setQuery("");
    setActive(0);
    setNote("");
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    requestAnimationFrame(() => returnFocus.current?.focus?.());
  };

  // Global shortcut + the open event.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => {
          if (!o)
            returnFocus.current = document.activeElement as HTMLElement | null;
          return !o;
        });
        setQuery("");
        setActive(0);
        setNote("");
      }
    };
    const onOpen = () => show();
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMANDS, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMANDS, onOpen);
    };
  }, []);

  // While open: lock scroll.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const smooth = lenis.current;
    smooth?.stop();
    return () => {
      html.style.overflow = prev;
      smooth?.start();
    };
  }, [open, lenis]);

  const q = query.trim().toLowerCase();
  const results = q
    ? COMMANDS.filter((c) =>
        `${c.label} ${c.group} ${c.hint ?? ""} ${c.keywords ?? ""}`
          .toLowerCase()
          .includes(q),
      )
    : COMMANDS;
  const current = Math.min(active, Math.max(0, results.length - 1));

  const runAt = (i: number) => {
    const cmd = results[i];
    if (!cmd) return;
    const a = cmd.action;
    switch (a.type) {
      case "go":
        // The site scrolls to the top itself (see i18n/navigation.ts)
        router.push(a.href, { scroll: false });
        break;
      case "copy-email":
        navigator.clipboard?.writeText(a.email).then(
          () => setNote(tc("emailCopied")),
          () => setNote(a.email),
        );
        window.setTimeout(close, 700);
        return; // stays open briefly to show "Email copied"
      case "cv": {
        const link = Object.assign(document.createElement("a"), cvLink(locale));
        document.body.append(link);
        link.click();
        link.remove();
        break;
      }
      case "theme":
        toggleTheme();
        break;
      case "open":
        window.open(a.href, "_blank", "noopener,noreferrer");
        break;
      case "lang":
        rememberLocale(a.locale);
        router.replace(pathname, { locale: a.locale, scroll: false });
        break;
    }
    close();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    const n = results.length;
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((current + 1) % Math.max(1, n));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((current - 1 + n) % Math.max(1, n));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(Math.max(0, n - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      runAt(current);
    } else if (e.key === "Tab") {
      // The input is the only stop inside the dialog.
      e.preventDefault();
    }
  };

  // Keep the active option in view.
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>(`[data-index="${current}"]`)
      ?.scrollIntoView({ block: "nearest" });
  }, [current, open]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {open && (
          <motion.div
            key="commands"
            className="fixed inset-0 z-(--z-overlay) flex items-start justify-center px-4 pt-[min(18vh,160px)]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: DUR.micro, ease: EASE.out } }}
            exit={{ opacity: 0, transition: { duration: exit(DUR.micro), ease: EASE.exit } }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-bg/70"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={t("dialog")}
              className="relative w-full max-w-[560px] overflow-hidden rounded-(--radius-card) border border-border bg-surface shadow-(--shadow-pop)"
              initial={{ scale: 0.97, y: -6 }}
              animate={{ scale: 1, y: 0, transition: { duration: DUR.micro, ease: EASE.out } }}
              exit={{ scale: 0.98, y: -4, transition: { duration: exit(DUR.micro), ease: EASE.exit } }}
              onKeyDown={onKeyDown}
            >
              <div className="flex items-center gap-3 border-b border-border px-4">
                <Search
                  aria-hidden
                  strokeWidth={1.5}
                  className="size-4 shrink-0 text-muted"
                />
                <input
                  ref={inputRef}
                  autoFocus
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  role="combobox"
                  aria-expanded="true"
                  aria-controls={listId}
                  aria-activedescendant={
                    results[current]
                      ? `${listId}-${results[current].id}`
                      : undefined
                  }
                  aria-autocomplete="list"
                  aria-label={t("search")}
                  placeholder={t("placeholder")}
                  className="h-14 min-w-0 flex-1 bg-transparent text-base text-fg placeholder:text-muted focus:outline-none"
                />
                <kbd className="text-label rounded-full border border-border px-2 py-1 text-micro text-muted">
                  Esc
                </kbd>
              </div>

              <ul
                ref={listRef}
                id={listId}
                role="listbox"
                aria-label={t("list")}
                className="max-h-[min(50vh,380px)] overflow-y-auto py-2"
              >
                {results.length === 0 && (
                  <li className="px-4 py-8 text-center text-muted">
                    {t("empty", { query })}
                  </li>
                )}
                {results.map((c, i) => {
                  const header =
                    c.group !== results[i - 1]?.group ? c.group : null;
                  return (
                    <li key={c.id} role="presentation">
                      {header && (
                        <p
                          aria-hidden
                          className="text-label px-4 pt-3 pb-2 text-micro text-muted"
                        >
                          {header}
                        </p>
                      )}
                      <div
                        id={`${listId}-${c.id}`}
                        role="option"
                        aria-selected={i === current}
                        data-index={i}
                        onMouseMove={() => i !== current && setActive(i)}
                        onClick={() => runAt(i)}
                        className={cn(
                          "relative isolate mx-2 flex min-h-11 cursor-pointer items-center gap-3 rounded-xl px-3 transition-colors duration-(--dur-micro)",
                          i === current ? "text-fg" : "text-muted",
                        )}
                      >
                        {i === current && (
                          <motion.span aria-hidden layoutId="cmd-highlight" transition={T.slide} className="absolute inset-0 -z-10 rounded-xl bg-surface-deep" />
                        )}
                        {c.icon}
                        <span className="flex-1 truncate">{c.label}</span>
                        {c.hint && (
                          <span className="truncate text-meta text-muted">
                            {c.hint}
                          </span>
                        )}
                        {i === current && (
                          <CornerDownLeft
                            aria-hidden
                            strokeWidth={1.5}
                            className="size-3.5 text-muted"
                          />
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between border-t border-border px-4 py-3 font-mono text-micro text-muted">
                <span>{t("help")}</span>
                <span
                  role="status"
                  aria-live="polite"
                  className="text-accent-text"
                >
                  {note}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
