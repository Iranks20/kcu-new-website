import type { NextConfig } from "next";

// Static export for cPanel (Apache) hosting: `npm run build` writes plain HTML/CSS/JS to out/.
// Redirects and headers can't come from Next.js here; scripts/build-htaccess.ts writes them to out/.htaccess.
const nextConfig: NextConfig = {
  output: "export",
  // Each page becomes folder/index.html, which Apache serves without extra rewrite rules.
  trailingSlash: true,
  // Hide the floating dev badge so local demos look like the real site.
  devIndicators: false,
  // Lets pages built ahead of time know when they were built (e.g. to close expired job adverts).
  env: { BUILD_TIME: String(Date.now()) },
  // No Node server to resize images on shared hosting, so images are served as they are (already WebP).
  images: { unoptimized: true },
};

export default nextConfig;
