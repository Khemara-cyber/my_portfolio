import { createNavigation } from "next-intl/navigation";
import { routing } from "@/i18n/routing";

/** Locale-aware Link, router and pathname (pathname is without /en or /km). */
export const { Link, redirect, usePathname, useRouter, getPathname } = createNavigation(routing);
