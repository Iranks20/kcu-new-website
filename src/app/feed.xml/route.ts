import { news } from "@/content/news";
import { site } from "@/content/site";
import { asset } from "@/lib/utils";

// RSS feed of the latest news, for feed readers, news aggregators and search engines.
export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (path: string) => new URL(asset(path), site.url).toString();

export function GET() {
  const items = news.slice(0, 30).map((n) => {
    const link = `${site.url}/news/${n.slug}/`;
    return [
      "    <item>",
      `      <title>${esc(n.title.replace(/\u2060/g, ""))}</title>`,
      `      <link>${link}</link>`,
      `      <guid isPermaLink="true">${link}</guid>`,
      `      <pubDate>${new Date(`${n.date}T09:00:00+03:00`).toUTCString()}</pubDate>`,
      `      <category>${esc(n.category)}</category>`,
      `      <description>${esc(n.excerpt)}</description>`,
      n.image ? `      <enclosure url="${esc(abs(n.image))}" type="image/${n.image.split(".").pop()?.replace("jpg", "jpeg")}" length="0"/>` : "",
      "    </item>",
    ]
      .filter(Boolean)
      .join("\n");
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(site.name)} news</title>
    <link>${site.url}/news/</link>
    <atom:link href="${site.url}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>${esc(`News and announcements from ${site.name}, Kampala, Uganda.`)}</description>
    <language>en-ug</language>
    ${news[0] ? `<lastBuildDate>${new Date(`${news[0].date}T09:00:00+03:00`).toUTCString()}</lastBuildDate>` : ""}
${items.join("\n")}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
