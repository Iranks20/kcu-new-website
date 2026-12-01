// Writes every value the content modules export (plus the results of their list helpers) to one JSON file,
// so two versions of the content layer can be compared exactly.
//   npx payload run src/cms/scripts/dump-content.ts -- <output.json>
import fs from "fs";

import * as audiences from "@/content/audiences";
import * as calendar from "@/content/calendar";
import * as campus from "@/content/campus";
import * as careers from "@/content/careers";
import * as events from "@/content/events";
import * as gallery from "@/content/gallery";
import * as intake from "@/content/intake";
import * as navigation from "@/content/navigation";
import * as news from "@/content/news";
import * as opportunities from "@/content/opportunities";
import * as outcomes from "@/content/outcomes";
import * as partners from "@/content/partners";
import * as people from "@/content/people";
import * as programmes from "@/content/programmes";
import * as proof from "@/content/proof";
import * as research from "@/content/research";
import * as schoolDetails from "@/content/school-details";
import * as schoolNews from "@/content/school-news";
import * as schools from "@/content/schools";
import * as search from "@/content/search";
import * as site from "@/content/site";
import * as staff from "@/content/staff";
import * as stories from "@/content/stories";
import * as university from "@/content/university";
import * as virtualTour from "@/content/virtual-tour";

const modules = {
  audiences, calendar, campus, careers, events, gallery, intake, navigation, news, opportunities, outcomes, partners,
  people, programmes, proof, research, schoolDetails, schools, site, stories, university, virtualTour,
};

const dump: Record<string, unknown> = {};
for (const [name, mod] of Object.entries(modules)) {
  for (const [key, value] of Object.entries(mod)) if (typeof value !== "function") dump[`${name}.${key}`] = value;
}
dump["staff.allStaff()"] = staff.allStaff();
dump["search.buildSearchIndex()"] = search.buildSearchIndex();
dump["research.allPublications()"] = research.allPublications();
dump["schoolNews.newsForSchool()"] = schools.schools.map((s) => schoolNews.newsForSchool(s.slug, 99).map((n) => n.slug));
dump["site.whatsappLink()"] = site.whatsappLink();

const file = process.argv[process.argv.length - 1];
fs.writeFileSync(file, JSON.stringify(dump, null, 2));
console.log("Wrote", Object.keys(dump).length, "values to", file);
process.exit(0);
