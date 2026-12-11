"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Copy,
  CornerDownLeft,
  Moon,
  Search,
} from "lucide-react";
import { useLenis } from "@/components/providers/SmoothScroll";
import { projects } from "@/data/projects";
import {
  activeSocials,
  cvLinkProps,
  cvReady,
  publicEmail,
  site,
} from "@/data/site";
import { toggleTheme } from "@/lib/theme-client";
import { cn } from "@/lib/utils";

import { OPEN_COMMANDS } from "@/lib/commands";

type Action =
  | { type: "go"; href: string }
  | { type: "copy-email"; email: string }
  | { type: "cv" }
  | { type: "theme" }
  | { type: "open"; href: string };

type Command = {
  id: string;
  group: "Go to" | "Projects" | "Actions";
  label: string;
  hint?: string;
  keywords?: string;
  icon: ReactNode;
  action: Action;
};

const icon = "size-4 shrink-0 text-muted";
const arrow = <ArrowRight className={icon} strokeWidth={1.25} />;
const github = activeSocials.find((s) => s.label === "GitHub");

/** Everything the menu can do. Static data: pages, projects, actions. */
const COMMANDS: Command[] = [
  {
    id: "home",
    group: "Go to",
    label: "Home",
    icon: arrow,
    action: { type: "go", href: "/" },
  },
  ...site.nav.map((n): Command => ({
    id: n.href,
    group: "Go to",
    label: n.label,
    icon: arrow,
    action: { type: "go", href: n.href },
  })),
  ...projects.map((p): Command => ({
    id: p.slug,
    group: "Projects",
    label: p.name,
    hint: "Case study",
    keywords: `${p.summary} ${p.stack.join(" ")}`,
    icon: arrow,
    action: { type: "go", href: `/work/${p.slug}` },
  })),
  ...(publicEmail
    ? [
        {
          id: "copy-email",
          group: "Actions",
          label: "Copy email",
          hint: publicEmail,
          keywords: "mail contact",
          icon: <Copy className={icon} strokeWidth={1.25} />,
          action: { type: "copy-email", email: publicEmail },
        } satisfies Command,
      ]
    : []),
  ...(cvReady
    ? [
        {
          id: "cv",
          group: "Actions",
          label: "Download résumé",
          hint: "PDF",
          keywords: "cv resume",
          icon: <ArrowDown className={icon} strokeWidth={1.25} />,
          action: { type: "cv" },
        } satisfies Command,
      ]
    : []),
  {
    id: "theme",
    group: "Actions",
    label: "Toggle theme",
    hint: "Light / dark",
    keywords: "dark light mode",
    icon: <Moon className={icon} strokeWidth={1.25} />,
    action: { type: "theme" },
  },
  ...(github
    ? [
        {
          id: "github",
          group: "Actions",
          label: "Open GitHub",
          hint: "New tab",
          keywords: "code source",
          icon: <ArrowUpRight className={icon} strokeWidth={1.25} />,
          action: { type: "open", href: github.href },
        } satisfies Command,
      ]
    : []),
];

/**
 * ⌘K / Ctrl+K command menu. A combobox (input + listbox) in a modal dialog:
 * type to filter, ↑/↓ to move, Enter to run, Esc to close. Focus stays in
 * the input and returns to whatever opened the menu. Opens in 150ms with a
 * small scale + fade (opacity only with reduced motion).
 */
export function CommandMenu({
  defaultOpen = false,
}: {
  defaultOpen?: boolean;
}) {
  const router = useRouter();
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
        router.push(a.href);
        break;
      case "copy-email":
        navigator.clipboard?.writeText(a.email).then(
          () => setNote("Email copied"),
          () => setNote(a.email),
        );
        window.setTimeout(close, 700);
        return; // stays open briefly to show "Email copied"
      case "cv": {
        const link = Object.assign(document.createElement("a"), cvLinkProps);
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
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-bg/70 backdrop-blur-sm"
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command menu"
              className="relative w-full max-w-[560px] overflow-hidden border border-line bg-surface shadow-[0_24px_64px_-24px_rgb(0_0_0/0.5)]"
              initial={{ scale: 0.97, y: -6 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.98, y: -4 }}
              transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
              onKeyDown={onKeyDown}
            >
              <div className="flex items-center gap-3 border-b border-line px-4">
                <Search
                  aria-hidden
                  strokeWidth={1.25}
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
                  aria-label="Search pages, projects and actions"
                  placeholder="Type a command or search…"
                  className="h-14 min-w-0 flex-1 bg-transparent text-[1rem] text-fg placeholder:text-muted focus:outline-none"
                />
                <kbd className="text-label rounded-xs border border-line px-1.5 py-0.5 text-[0.625rem] text-muted">
                  Esc
                </kbd>
              </div>

              <ul
                ref={listRef}
                id={listId}
                role="listbox"
                aria-label="Commands"
                className="max-h-[min(50vh,380px)] overflow-y-auto py-2"
              >
                {results.length === 0 && (
                  <li className="px-4 py-8 text-center text-muted">
                    No results for &ldquo;{query}&rdquo;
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
                          className="text-label px-4 pt-3 pb-1.5 text-[0.625rem] text-muted"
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
                          "mx-2 flex min-h-11 cursor-pointer items-center gap-3 rounded-xs px-3 transition-colors duration-150",
                          i === current ? "bg-bg text-fg" : "text-fg/90",
                        )}
                      >
                        {c.icon}
                        <span className="flex-1 truncate">{c.label}</span>
                        {c.hint && (
                          <span className="truncate text-[0.8125rem] text-muted">
                            {c.hint}
                          </span>
                        )}
                        {i === current && (
                          <CornerDownLeft
                            aria-hidden
                            strokeWidth={1.25}
                            className="size-3.5 text-muted"
                          />
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>

              <div className="flex items-center justify-between border-t border-line px-4 py-2.5 font-mono text-[0.6875rem] text-muted">
                <span>↑↓ to move · Enter to run</span>
                <span
                  role="status"
                  aria-live="polite"
                  className="text-accent-ink"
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
