/* eslint-disable @typescript-eslint/no-explicit-any */
// One-off import of the content that was only on the old site (kcu/frontend), from src/cms/import/old-site-2026-12.json:
// the missing news stories, leadership biographies, the Guild / Dean of Students / counselling / graduation / QA /
// library / fees content, real alumni with photos, and the programme rename and removal.
// It can be run more than once: records are matched by title or name, and only the fields it brings are changed.
//   IMPORT_DRY_RUN=1 npm run cms:import-old-site   # shows what would change
//   npm run cms:import-old-site
import fs from "fs";
import path from "path";
import { getPayload, type Payload } from "payload";
import config from "@payload-config";
import data from "../import/old-site-2026-12.json";
import { paragraphsToLexical } from "../sync/lexical";
import { toDateValue } from "../sync/dates";

const DRY = Boolean(process.env.IMPORT_DRY_RUN);
const publicDir = path.resolve(process.cwd(), "public");
// The snapshot and live site are refreshed once, by hand, after the import; not on every save.
const context = { skipSync: true };
let payload: Payload;

const log = (msg: string) => console.log(`${DRY ? "[dry run] " : ""}${msg}`);
const texts = (list: string[] | undefined) => (list ?? []).map((text) => ({ text }));
const joinParas = (list: string[] | undefined) => (list ?? []).join("\n\n");

function slugify(title: string) {
  const s = title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  if (s.length <= 80) return s;
  const cut = s.slice(0, 80);
  return cut.slice(0, cut.lastIndexOf("-"));
}

/** The media id for a file in /public, uploading it the first time (matched on its /public path). */
async function media(src: string | undefined, alt: string): Promise<number | undefined> {
  if (!src) return undefined;
  const found = await payload.find({ collection: "media", where: { sourcePath: { equals: src } }, limit: 1, depth: 0, overrideAccess: true });
  if (found.docs[0]) return found.docs[0].id as number;
  const file = path.join(publicDir, decodeURI(src));
  if (!fs.existsSync(file)) throw new Error(`Missing file public${src}`);
  log(`  + media ${src}`);
  if (DRY) return undefined;
  const doc = await payload.create({ collection: "media", data: { alt, sourcePath: src }, filePath: file, context, overrideAccess: true });
  return doc.id as number;
}

const peopleCache = new Map<string, number | undefined>();
async function personId(name: string | undefined) {
  if (!name) return undefined;
  if (!peopleCache.has(name)) {
    const found = await payload.find({ collection: "people", where: { name: { equals: name } }, limit: 1, depth: 0, overrideAccess: true });
    if (!found.docs[0]) console.warn(`  ! no person named "${name}" (the message is saved without a portrait)`);
    peopleCache.set(name, found.docs[0]?.id as number | undefined);
  }
  return peopleCache.get(name);
}

const message = async (from: string | undefined, role: string | undefined, paras: string[] | undefined, extra: Record<string, any> = {}) => ({
  person: await personId(from),
  role,
  message: joinParas(paras),
  ...extra,
});

async function updateGlobal(slug: any, patch: Record<string, any>) {
  log(`Page "${slug}": ${Object.keys(patch).join(", ")}`);
  if (!DRY) await payload.updateGlobal({ slug, data: patch as any, context, overrideAccess: true });
}

async function news() {
  console.log("News…");
  // Oldest first, so the newest story is also the newest record.
  for (const a of [...data.news].sort((x, y) => x.date.localeCompare(y.date)) as any[]) {
    const exists = await payload.find({ collection: "news", where: { title: { equals: a.title } }, limit: 1, depth: 0, overrideAccess: true, draft: true });
    if (exists.docs[0]) {
      log(`  = "${a.title}" already there`);
      continue;
    }
    log(`  + "${a.title}" (${a.date})`);
    const image = await media(a.image, a.imageAlt || a.title);
    const gallery = [];
    for (const g of a.gallery ?? []) gallery.push({ image: await media(g.src, g.alt), alt: g.alt });
    if (DRY) continue;
    await payload.create({
      collection: "news",
      data: {
        title: a.title,
        slug: slugify(a.title),
        generateSlug: false,
        date: toDateValue(a.date),
        category: a.category,
        excerpt: a.excerpt,
        image,
        imageAlt: a.imageAlt,
        body: paragraphsToLexical(a.body),
        highlights: a.highlights ?? [],
        gallery,
        externalUrl: a.externalUrl,
        _status: "published",
      } as any,
      context,
      draft: false,
      overrideAccess: true,
    });
  }
}

async function bios() {
  console.log("Biographies…");
  for (const b of data.bios) {
    const id = await personId(b.name);
    if (!id) continue;
    const doc: any = await payload.findByID({ collection: "people", id, depth: 0, overrideAccess: true });
    const bio = joinParas(b.bio);
    if (doc.bio === bio) continue;
    log(`  ~ ${b.name}`);
    if (!DRY) await payload.update({ collection: "people", id, data: { bio } as any, context, overrideAccess: true });
  }
}

async function programmes() {
  console.log("Programmes…");
  for (const r of data.programmes.rename) {
    const found = await payload.find({ collection: "programmes", where: { title: { equals: r.from } }, limit: 1, depth: 0, overrideAccess: true });
    if (!found.docs[0]) continue;
    // Only the title changes: the slug (and so the page address) stays the same.
    log(`  ~ "${r.from}" → "${r.to}"`);
    if (!DRY) await payload.update({ collection: "programmes", id: found.docs[0].id, data: { title: r.to } as any, context, overrideAccess: true });
  }
  for (const title of data.programmes.remove) {
    const found = await payload.find({ collection: "programmes", where: { title: { equals: title } }, limit: 1, depth: 0, overrideAccess: true });
    const doc = found.docs[0];
    if (!doc) continue;
    const stories = await payload.count({ collection: "stories", where: { programme: { equals: doc.id } }, overrideAccess: true });
    if (stories.totalDocs) {
      console.warn(`  ! "${title}" is used by ${stories.totalDocs} student stories; not deleted`);
      continue;
    }
    // Take it out of the intake campaign's featured list first, so nothing points at a deleted record.
    const intake: any = await payload.findGlobal({ slug: "intake-campaign" as any, depth: 0, overrideAccess: true });
    const featured = (intake?.featured ?? []) as any[];
    if (featured.some((f) => f.programme === doc.id)) {
      log(`  ~ intake campaign: drop "${title}" from featured programmes`);
      if (!DRY) await payload.updateGlobal({ slug: "intake-campaign" as any, data: { featured: featured.filter((f) => f.programme !== doc.id) } as any, context, overrideAccess: true });
    }
    log(`  - "${title}"`);
    if (!DRY) await payload.delete({ collection: "programmes", id: doc.id, context, overrideAccess: true });
  }
}

async function pages() {
  console.log("Pages…");
  const a = data.admissions;
  await updateGlobal("admissions", {
    requiredDocuments: texts(a.requiredDocuments),
    entryRequirements: {
      ...((await payload.findGlobal({ slug: "admissions" as any, depth: 0, overrideAccess: true })) as any).entryRequirements,
      degree: texts(a.entryRequirements.degree),
      diploma: texts(a.entryRequirements.diploma),
      hec: texts(a.entryRequirements.hec),
    },
    feesIntro: a.fees.intro,
    feesInfo: a.fees.info,
    feeResponsibilities: texts(a.fees.responsibilities),
    feeCategories: texts(a.fees.categories),
  });

  const l = data.library;
  await updateGlobal("library", {
    hours: l.hours,
    welcome: joinParas(l.welcome),
    theme: l.theme,
    vision: l.vision,
    mission: l.mission,
    values: l.values,
    eResourceSteps: texts(l.eResourceSteps),
    rules: texts(l.rules),
    faqs: l.faqs,
  });

  const qa = data.qualityAssurance;
  await updateGlobal("leadership", {
    qualityAssurance: { intro: qa.intro, message: await message(qa.director, qa.role, qa.message), functions: qa.functions },
  });

  const g = data.guild;
  await updateGlobal("student-life", {
    guild: {
      intro: g.intro,
      about: joinParas(g.about),
      areas: texts(g.areas),
      message: await message(g.from, g.role, g.message, { heading: g.heading, signOff: g.signOff }),
    },
  });

  const d = data.deanOfStudents;
  const c = data.counselling;
  const gr = data.graduation;
  await updateGlobal("students-parents", {
    deanOfStudents: {
      intro: d.intro,
      message: await message(d.from, d.role, d.message),
      commitments: d.commitments,
      studentActions: texts(d.studentActions),
      officeAreas: texts(d.officeAreas),
    },
    counselling: {
      intro: c.intro,
      message: await message(c.from, c.role, c.message),
      vision: c.vision,
      mission: c.mission,
      values: texts(c.values),
      channels: texts(c.channels),
      concernAreas: c.concernAreas.map((x) => ({ title: x.title, summary: x.summary, items: texts(x.items) })),
      location: c.location,
      days: c.days,
      time: c.time,
      closing: c.closing,
    },
    graduation: {
      intro: gr.intro,
      eligibility: gr.eligibility,
      clearanceText: gr.clearanceText,
      clearanceOffices: texts(gr.clearanceOffices),
      clearanceForm: await media(gr.clearanceForm, "Graduation clearance form"),
      fees: gr.fees,
      listTitle: gr.listTitle,
      listText: gr.listText,
      listNote: gr.listNote,
      listFile: await media(gr.listFile, gr.listTitle || "Graduation list"),
      checklist: texts(gr.checklist),
      guidelines: texts(gr.guidelines),
    },
  });

  // The real alumni from the old site replace the illustrative ones.
  const spotlight = [];
  for (const al of data.alumni) spotlight.push({ name: al.name, now: al.now, quote: al.quote, photo: await media(al.photo, al.name), sample: false });
  await updateGlobal("alumni-page", { spotlight });
}

async function navigation() {
  console.log("Menus…");
  const nav: any = await payload.findGlobal({ slug: "navigation" as any, depth: 0, overrideAccess: true });
  const add = [
    { menu: "Campus Life", column: "Support", label: "Counselling & guidance", href: "/students/counselling", after: "/campus-life#support" },
    { menu: "Campus Life", column: "Support", label: "Graduation", href: "/students/graduation", after: "/students" },
    { menu: "About", column: "The University", label: "Quality assurance", href: "/about/quality-assurance", after: "/about/leadership" },
  ];
  let changed = false;
  for (const x of add) {
    const col = nav.mainNav?.find((m: any) => m.label === x.menu)?.columns?.find((c: any) => c.title === x.column);
    if (!col) {
      console.warn(`  ! menu "${x.menu} → ${x.column}" not found; add ${x.href} by hand`);
      continue;
    }
    if (col.links.some((l: any) => l.href === x.href)) continue;
    const at = col.links.findIndex((l: any) => l.href === x.after);
    col.links.splice(at < 0 ? col.links.length : at + 1, 0, { label: x.label, href: x.href });
    log(`  + ${x.menu} → ${x.column}: ${x.label}`);
    changed = true;
  }
  if (changed && !DRY) await payload.updateGlobal({ slug: "navigation" as any, data: { mainNav: nav.mainNav } as any, context, overrideAccess: true });
}

async function main() {
  payload = await getPayload({ config });
  await news();
  await bios();
  await programmes();
  await pages();
  await navigation();
  console.log(DRY ? "Dry run finished: nothing was changed." : "Import finished. Run npm run cms:pull (or save anything in the admin) to refresh the site.");
}

// `payload run` exits once this module has loaded, so wait for the work at the top level.
try {
  await main();
  process.exit(0);
} catch (err) {
  console.error(err);
  process.exit(1);
}
