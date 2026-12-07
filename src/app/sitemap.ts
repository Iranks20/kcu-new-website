import type { MetadataRoute } from "next";
import { programmes } from "@/content/programmes";
import { schools } from "@/content/schools";
import { news } from "@/content/news";
import { events } from "@/content/events";
import { stories } from "@/content/stories";
import { site } from "@/content/site";
import { allStaff } from "@/content/staff";
import { asset } from "@/lib/utils";
import { counselling, graduation } from "@/content/audiences";
import { qualityAssurance } from "@/content/people";
import { calendarTerms } from "@/content/calendar";

const pages = [
  "",
  "/programmes",
  "/programmes/compare",
  "/admissions",
  // Listed only once the official calendar is in the admin.
  ...(calendarTerms.length ? ["/academic-calendar"] : []),
  "/admissions/track",
  "/intake",
  "/request-information",
  "/employers",
  "/about/kcu-2030",
  "/suppliers",
  "/students",
  "/parents",
  "/library",
  "/about/facts",
  "/visit/campus-map",
  "/international",
  "/visit",
  "/visit/virtual-tour",
  "/scholarships",
  "/postgraduate",
  "/stories",
  "/alumni",
  "/about/staff",
  "/schools",
  "/research",
  "/campus-life",
  "/news",
  "/events",
  "/gallery",
  "/about",
  "/about/leadership",
  "/careers",
  "/press",
  "/contact",
  "/privacy",
  "/terms",
  "/accessibility",
  // Pages that exist only once their content is set in the admin.
  ...(counselling.intro || counselling.message ? ["/students/counselling"] : []),
  ...(graduation.intro || graduation.checklist.length ? ["/students/graduation"] : []),
  ...(qualityAssurance.intro || qualityAssurance.message ? ["/about/quality-assurance"] : []),
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Pages live at /path/ (trailingSlash), the same address as their canonical link, so search engines
  // never have to follow a redirect from the sitemap.
  const url = (path: string) => `${site.url}${path.replace(/\/?$/, "/")}`;
  const img = (path?: string) => (path ? [new URL(asset(path), site.url).toString()] : undefined);
  return [
    ...pages.map((p) => ({ url: url(p), changeFrequency: "weekly" as const, priority: p === "" ? 1 : 0.7 })),
    ...programmes.map((p) => ({ url: url(`/programmes/${p.slug}`), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...schools.map((s) => ({ url: url(`/schools/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.7, images: img(s.image) })),
    ...stories.map((s) => ({ url: url(`/stories/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...allStaff().map((s) => ({ url: url(`/about/staff/${s.slug}`), changeFrequency: "monthly" as const, priority: 0.4 })),
    ...events.map((e) => ({ url: url(`/events/${e.slug}`), lastModified: e.date, priority: 0.5, images: img(e.image) })),
    ...news.map((n) => ({ url: url(`/news/${n.slug}`), lastModified: n.date, priority: 0.5, images: img(n.image) })),
  ];
}

// Written once at build time (needed for the static website build).
export const dynamic = "force-static";
