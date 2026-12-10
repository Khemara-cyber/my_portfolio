"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { usePageTransition } from "@/components/motion/PageTransition";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * next/link that plays the overlay wipe. Cmd/Ctrl-click, middle-click and
 * downloads still behave natively because `onNavigate` only fires for
 * same-tab client navigations.
 */
export function TransitionLink({ href, onNavigate, ...props }: Props) {
  const { navigate } = usePageTransition();

  return (
    <Link
      href={href}
      {...props}
      onNavigate={(event) => {
        onNavigate?.(event);
        event.preventDefault();
        navigate(href);
      }}
    />
  );
}
