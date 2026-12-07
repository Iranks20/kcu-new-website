// llms.txt (https://llmstxt.org): a plain-Markdown guide to the site for AI assistants and answer engines,
// built from the same content as the pages, so it is refreshed on every publish.
// Sample/illustrative content (student stories, placeholder events) is left out on purpose.
import { programmes, levelLabels, entryRequirements, type Level } from "@/content/programmes";
import { schools } from "@/content/schools";
import { news } from "@/content/news";
import { site } from "@/content/site";
import { viceChancellor, management } from "@/content/people";
import { mission, vision, coreValues, intakes, applicationSteps, requiredDocuments, admissionFaqs, accreditations, feesInfo } from "@/content/university";
import { calendarTerms } from "@/content/calendar";

// Pages end in "/" (trailingSlash); a query string goes after it.
const url = (path: string) => {
  const [p, q] = path.split("?");
  return `${site.url}${p.replace(/\/?$/, "/")}${q ? `?${q}` : ""}`;
};
const link = (label: string, path: string, note?: string) => `- [${label}](${url(path)})${note ? `: ${note}` : ""}`;
const levels = Object.keys(levelLabels) as Level[];
const one = (s: string) => s.replace(/\s+/g, " ").trim();

function header() {
  return [
    `# ${site.name}`,
    "",
    `> ${one(site.description)} Motto: "${site.motto}".`,
    "",
    `${site.name} (${site.shortName}) is at ${site.contact.address}. Applications are made online at ${site.applyUrl}. ` +
      `Phone ${site.contact.phone} or ${site.contact.phone2}, email ${site.contact.email} (admissions: ${site.contact.admissionsEmail}). Office hours: ${site.contact.hours}.`,
  ];
}

/** /llms.txt: what the University is and where to find each thing. */
export function llmsTxt() {
  const lines = [
    ...header(),
    "",
    "## Study",
    link("All programmes", "/programmes", `${programmes.length} programmes with fees, duration, intakes and entry requirements`),
    ...levels.map((l) => link(levelLabels[l], `/programmes?level=${l}`)),
    link("Compare programmes", "/programmes/compare"),
    ...schools.map((s) => link(s.name, `/schools/${s.slug}`, one(s.tagline))),
    link("Postgraduate study", "/postgraduate"),
    "",
    "## Admissions and fees",
    link("How to apply, entry requirements and tuition fees", "/admissions"),
    link("Current intake", "/intake"),
    link("Scholarships and funding", "/scholarships"),
    link("International students", "/international"),
    link("Request information", "/request-information"),
    ...(calendarTerms.length ? [link("Academic calendar", "/academic-calendar")] : []),
    "",
    "## The University",
    link("About KCU", "/about"),
    link("Facts and figures", "/about/facts"),
    link("Leadership and governance", "/about/leadership"),
    link("Quality assurance", "/about/quality-assurance"),
    link("KCU 2030 strategy", "/about/kcu-2030"),
    link("Research", "/research"),
    link("Staff directory", "/about/staff"),
    link("Contact", "/contact"),
    "",
    "## Students and community",
    link("Current students", "/students"),
    link("Counselling and guidance", "/students/counselling"),
    link("Graduation", "/students/graduation"),
    link("Campus life and Student Guild", "/campus-life"),
    link("Library", "/library"),
    link("Parents and sponsors", "/parents"),
    link("Alumni", "/alumni"),
    link("Careers at KCU", "/careers"),
    link("Visit and campus map", "/visit"),
    "",
    "## News",
    link("All news", "/news"),
    ...news.slice(0, 10).map((n) => link(one(n.title), `/news/${n.slug}`, n.date)),
    "",
    "## Optional",
    link("Full details for AI assistants (programmes, fees, admissions, leadership)", "/llms-full.txt"),
    link("Sitemap", "/sitemap.xml"),
    link("News feed (RSS)", "/feed.xml"),
  ];
  return lines.join("\n") + "\n";
}

/** /llms-full.txt: the facts themselves, so an assistant can answer without visiting every page. */
export function llmsFullTxt() {
  const out: string[] = [...header(), ""];
  out.push("## Mission and vision", "", `Mission: ${one(mission)}`, "", `Vision: ${one(vision)}`, "");
  if (coreValues.length) out.push("Core values: " + coreValues.map((v) => v.title).join(", ") + ".", "");
  if (accreditations.length) out.push("## Accreditation", "", ...accreditations.map((a) => `- ${a.title}: ${one(a.text)}`), "");

  out.push("## Leadership", "", `- Vice Chancellor: ${viceChancellor.name}`, ...management.filter((p) => p.name !== viceChancellor.name).map((p) => `- ${p.role}: ${p.name}`), "", `More: ${url("/about/leadership")}`, "");

  out.push("## Schools", "");
  for (const s of schools) {
    out.push(`### ${s.name}`, "", one(s.description.join(" ")), "");
    if (s.departments.length) out.push("Departments: " + s.departments.map((d) => d.name).join(", ") + ".", "");
    out.push(`Page: ${url(`/schools/${s.slug}`)}`, "");
  }

  out.push("## Programmes", "", `Tuition is listed in US dollars, per semester (per course for short courses), as on each programme page. ${one(feesInfo.info)}`.trim(), "");
  for (const l of levels) {
    const list = programmes.filter((p) => p.level === l);
    if (!list.length) continue;
    out.push(`### ${levelLabels[l]}`, "");
    for (const p of list) {
      const school = schools.find((s) => s.slug === p.school)?.name;
      out.push(
        `- **${p.title}** (${p.code}). ${school ? `${school}. ` : ""}Duration: ${p.duration}. ` +
          `Fees per ${p.fees.per}: ${p.fees.local} for East African students, ${p.fees.international} for international students. ` +
          `Study modes: ${p.modes.join(", ")}. Intakes: ${p.intakes.join(", ")}. ${one(p.overview)} ${url(`/programmes/${p.slug}`)}`,
      );
    }
    out.push("");
    const req = entryRequirements[l] ?? [];
    if (req.length) out.push(`General entry requirements (${levelLabels[l]}):`, ...req.map((r) => `- ${one(r)}`), "");
  }

  out.push("## Admissions", "");
  if (intakes.length) out.push("Intakes:", ...intakes.map((i) => `- ${i.name}: ${[i.status, i.opens && `applications open ${i.opens}`, i.closes && `close ${i.closes}`, i.starts && `classes start ${i.starts}`].filter(Boolean).join(", ")}.`), "");
  if (applicationSteps.length) out.push("How to apply:", ...applicationSteps.map((s, i) => `${i + 1}. ${s.title}: ${one(s.text)}`), "");
  if (requiredDocuments.length) out.push("Documents needed:", ...requiredDocuments.map((d) => `- ${one(d)}`), "");
  if (admissionFaqs.length) out.push("Frequently asked questions:", "", ...admissionFaqs.flatMap((f) => [`Q: ${one(f.q)}`, `A: ${one(f.a)}`, ""]));

  out.push("## Latest news", "", ...news.slice(0, 25).map((n) => `- ${n.date}: ${one(n.title)}. ${one(n.excerpt)} ${url(`/news/${n.slug}`)}`), "");
  return out.join("\n") + "\n";
}

export const textHeaders = { "Content-Type": "text/plain; charset=utf-8" };
