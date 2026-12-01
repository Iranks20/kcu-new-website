import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/search-index.json" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}

// Written once at build time (static export).
export const dynamic = "force-static";
