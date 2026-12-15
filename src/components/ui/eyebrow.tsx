import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small red-tint label above a section title. */
export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-label text-accent-text", className)}>{children}</p>;
}
