import Link from "next/link";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href"> & { href: string };

/**
 * next/link with a string href. Route changes fade the new page in
 * (app/template.tsx); there is no overlay to wait for.
 */
export function TransitionLink({ href, ...props }: Props) {
  return <Link href={href} {...props} />;
}
