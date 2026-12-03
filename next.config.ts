import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";
import { legacyRedirects } from "./legacy-redirects";

const dirname = path.dirname(fileURLToPath(import.meta.url));

// One codebase, two builds:
// - "npm run build:site" (SITE_BUILD=static): the public website as plain files in out/, for cPanel's public_html.
//   The Payload admin routes (*.admin.tsx / *.admin.ts) are left out, and so is the server.
// - "npm run build" (default): the Next.js server with the Payload admin at /admin and /api, for admin.kcu.ac.ug.
//   In production it serves only the admin: other pages redirect to the public website (PUBLIC_SITE_URL).
const staticSite = process.env.SITE_BUILD === "static";
const publicSite = process.env.PUBLIC_SITE_URL?.replace(/\/+$/, "");

const shared: NextConfig = {
  // Hide the floating dev badge so local demos look like the real site.
  devIndicators: false,
  // Lets pages built ahead of time know when they were built (e.g. to close expired job adverts).
  env: { BUILD_TIME: String(Date.now()) },
  experimental: {
    // The site and the Payload admin each have their own root layout, so unmatched URLs
    // need a global 404 page (src/app/global-not-found.tsx).
    globalNotFound: true,
  },
  // Payload's packages import ".js" paths that point at TypeScript files.
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      ".cjs": [".cts", ".cjs"],
      ".js": [".ts", ".tsx", ".js", ".jsx"],
      ".mjs": [".mts", ".mjs"],
    };
    return webpackConfig;
  },
  // TURBOPACK_ROOT: set by scripts/publish-site.mjs, whose build folder links to the admin's node_modules.
  turbopack: { root: process.env.TURBOPACK_ROOT || path.resolve(dirname) },
};

const staticConfig: NextConfig = {
  ...shared,
  output: "export",
  // Each page becomes folder/index.html, which Apache serves without extra rewrite rules.
  trailingSlash: true,
  // No Node server to resize images on shared hosting, so images are served as they are (already WebP).
  images: { unoptimized: true },
  // Redirects and headers live in out/.htaccess (scripts/build-htaccess.mts).
};

const serverConfig: NextConfig = {
  ...shared,
  pageExtensions: ["tsx", "ts", "jsx", "js", "admin.tsx", "admin.ts"],
  async redirects() {
    if (publicSite) {
      // The admin server: send visitors who land on a website page to the real website.
      return [{ source: "/:path((?!admin|api|_next|media).*)", destination: `${publicSite}/:path`, permanent: false }];
    }
    return legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  async headers() {
    // Keep the admin out of search results.
    return publicSite ? [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }] : [];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 85],
  },
};

export default staticSite ? staticConfig : withPayload(serverConfig, { devBundleServerPackages: false });
