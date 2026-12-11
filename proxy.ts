import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

/** Sends visitors to /en or /km (cookie first, then Accept-Language). */
export default createMiddleware(routing);

export const config = {
  // Everything except Next internals, files with an extension, the CV page and metadata images
  matcher: ["/((?!_next|_vercel|api|cv|icon|apple-icon|opengraph-image|.*\\..*).*)"],
};
