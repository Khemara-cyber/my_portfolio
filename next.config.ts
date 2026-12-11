import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";

import { site } from "./data/site";

/**
 * Résumé links only show when the PDF at site.cv.href exists and is not a
 * "[TODO]" placeholder, so they never point at a missing file. Checked at
 * build/dev start, then inlined for server and client code alike.
 */
const cvFile = join(process.cwd(), "public", site.cv.href);
const cvFileReady = existsSync(cvFile) && !readFileSync(cvFile).includes("[TODO]");

const nextConfig: NextConfig = {
  env: {
    CV_FILE_READY: String(cvFileReady),
    BUILD_YEAR: String(new Date().getFullYear()),
    // Footer status line: "Last updated Dec 2026"
    BUILD_MONTH: new Date().toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "Asia/Phnom_Penh" }),
  },
  cacheComponents: true,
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

export default nextConfig;
