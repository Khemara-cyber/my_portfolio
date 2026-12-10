import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import type { NextConfig } from "next";

/**
 * The résumé button only shows when public/cv/khemara-cv.pdf exists and is
 * not the old "[TODO] Replace this file" placeholder. Checked at build/dev
 * start, then inlined for server and client code alike.
 */
const cvFile = join(process.cwd(), "public/cv/khemara-cv.pdf");
const cvFileReady = existsSync(cvFile) && !readFileSync(cvFile).includes("[TODO]");

const nextConfig: NextConfig = {
  env: { CV_FILE_READY: String(cvFileReady), BUILD_YEAR: String(new Date().getFullYear()) },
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
