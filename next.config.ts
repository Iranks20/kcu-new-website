import { withPayload } from "@payloadcms/next/withPayload";
import type { NextConfig } from "next";
import path from "path";
import { fileURLToPath } from "url";
import { legacyRedirects } from "./legacy-redirects";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  // Hide the floating dev badge so local demos look like the real site.
  devIndicators: false,
  // Lets pages built ahead of time know when they were built (e.g. to close expired job adverts).
  env: { BUILD_TIME: String(Date.now()) },
  experimental: {
    // The site and the Payload admin each have their own root layout, so unmatched URLs
    // need a global 404 page (src/app/global-not-found.tsx).
    globalNotFound: true,
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75, 85],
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
  turbopack: { root: path.resolve(dirname) },
};

export default withPayload(nextConfig, { devBundleServerPackages: false });
