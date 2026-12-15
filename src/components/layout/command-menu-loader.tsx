"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { OPEN_COMMANDS } from "@/lib/commands";

const CommandMenu = dynamic(() => import("@/components/layout/command-menu").then((m) => m.CommandMenu), { ssr: false });

/**
 * Keeps the command menu out of the first page load: listens for ⌘K /
 * Ctrl+K or the open event, then loads the menu and opens it. From then on
 * the menu handles its own shortcut.
 */
export function CommandMenuLoader() {
  const [load, setLoad] = useState(false);

  useEffect(() => {
    if (load) return;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setLoad(true);
      }
    };
    const onOpen = () => setLoad(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_COMMANDS, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_COMMANDS, onOpen);
    };
  }, [load]);

  return load ? <CommandMenu defaultOpen /> : null;
}
