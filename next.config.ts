import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

import { site } from "./src/content/site";

/**
 * Résumé links only show when the PDF at site.cv.href exists and is not a
 * "[TODO]" placeholder, so they never point at a missing file. Checked at
 * build/dev start, then inlined for server and client code alike.
 */
const cvFile = join(process.cwd(), "public", site.cv.href);
const cvFileReady = existsSync(cvFile) && !readFileSync(cvFile).includes("[TODO]");
// A Khmer CV is optional: used in Khmer mode once public/cv/…-km.pdf exists.
const cvKmReady = existsSync(cvFile.replace(/\.pdf$/, "-km.pdf"));

const nextConfig: NextConfig = {
  env: {
    CV_FILE_READY: String(cvFileReady),
    CV_KM_READY: String(cvKmReady),
    BUILD_YEAR: String(new Date().getFullYear()),
  },
  cacheComponents: true,
  // CSS arrives with the HTML (no render-blocking request): most visitors are new.
  experimental: { inlineCss: true },
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
