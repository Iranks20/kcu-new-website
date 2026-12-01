// News articles. Edited in the admin (News & Events → News); this file reads the snapshot in ./data/news.json,
// which `npm run cms:pull` refreshes from the database before every build.

import { keepNumberRangesTogether } from "@/lib/utils";
import data from "./data/news.json";

export type NewsArticle = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  category: string;
  excerpt: string;
  image?: string;
  imageAlt: string;
  highlights?: { label: string; value: string }[];
  gallery?: { src: string; alt: string }[];
  body: string[];
  externalUrl?: string;
};

const articles = data.articles as NewsArticle[];

// Word joiners stop a score such as "2–0" from breaking across lines in headlines.
export const news: NewsArticle[] = articles.map((a) => ({ ...a, title: keepNumberRangesTogether(a.title) }));

export const newsCategories = Array.from(new Set(news.map((n) => n.category))).sort();

export function getArticle(slug: string) {
  return news.find((n) => n.slug === slug);
}
