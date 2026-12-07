/* eslint-disable @typescript-eslint/no-explicit-any */
// Copies the content snapshot (src/content/data/*.json) into Payload: every collection and page, with images
// uploaded to the media library. Existing content is deleted first, so only run this to set up a database.
//   SEED_RESET=1 npm run cms:seed
import fs from "fs";
import path from "path";
import { getPayload, type Payload } from "payload";
import config from "@payload-config";

import audiences from "@/content/data/audiences.json";
import calendar from "@/content/data/calendar.json";
import campus from "@/content/data/campus.json";
import careers from "@/content/data/careers.json";
import events from "@/content/data/events.json";
import gallery from "@/content/data/gallery.json";
import intake from "@/content/data/intake.json";
import navigation from "@/content/data/navigation.json";
import news from "@/content/data/news.json";
import opportunities from "@/content/data/opportunities.json";
import outcomes from "@/content/data/outcomes.json";
import partners from "@/content/data/partners.json";
import people from "@/content/data/people.json";
import programmes from "@/content/data/programmes.json";
import proof from "@/content/data/proof.json";
import research from "@/content/data/research.json";
import schoolDetails from "@/content/data/school-details.json";
import schools from "@/content/data/schools.json";
import site from "@/content/data/site.json";
import stories from "@/content/data/stories.json";
import university from "@/content/data/university.json";
import virtualTour from "@/content/data/virtual-tour.json";
import { personSlug } from "../../collections/People";
import { paragraphsToLexical } from "../sync/lexical";
import { parseDeadline, toDateValue } from "../sync/dates";

const CONTENT_COLLECTIONS = [
  "research-projects",
  "research-centres",
  "publications",
  "stories",
  "programmes",
  "schools",
  "people",
  "news",
  "events",
  "newsletters",
  "scholarships",
  "vacancies",
  "gallery",
  "partners",
  "tour-stops",
  "media",
] as const;

const publicDir = path.resolve(process.cwd(), "public");
// Skip the build/dev sync hooks while seeding.
const context = { skipSync: true };

let payload: Payload;
const mediaByPath = new Map<string, number>();
const peopleByName = new Map<string, number>();
const ids = { schools: new Map<string, number>(), schoolsByShort: new Map<string, number>(), programmes: new Map<string, number>(), news: new Map<string, number>() };

const humanise = (file: string) =>
  path
    .basename(file, path.extname(file))
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** Uploads a file from /public once and returns its media id. */
async function media(src: string | undefined, alt?: string): Promise<number | undefined> {
  if (!src) return undefined;
  if (mediaByPath.has(src)) return mediaByPath.get(src);
  const file = path.join(publicDir, decodeURI(src));
  if (!fs.existsSync(file)) {
    console.warn(`  ! missing file ${src}`);
    return undefined;
  }
  const doc = await payload.create({
    collection: "media",
    data: { alt: alt?.trim() || humanise(src), sourcePath: src },
    filePath: file,
    context,
  });
  mediaByPath.set(src, doc.id as number);
  return doc.id as number;
}

let personOrder = 0;
const usedSlugs = new Set<string>();
/** People who differ only by title ("Mr." / "Dr.") get "-2", "-3"… so each record keeps its own name. */
function uniqueSlug(base: string) {
  let slug = base;
  for (let i = 2; usedSlugs.has(slug); i++) slug = `${base}-${i}`;
  usedSlugs.add(slug);
  return slug;
}
/** Finds or creates a person by their exact name (titles included). */
async function person(p: { name?: string; role: string; image?: string; department?: string }, extra: Record<string, any> = {}) {
  if (!p.name) return undefined;
  if (peopleByName.has(p.name)) return peopleByName.get(p.name);
  const doc = await payload.create({
    collection: "people",
    data: {
      name: p.name,
      role: p.role,
      photo: await media(p.image, p.name),
      department: p.department,
      unit: "other",
      slug: uniqueSlug(personSlug(p.name)),
      generateSlug: false,
      order: personOrder++,
      ...extra,
    } as any,
    context,
  });
  peopleByName.set(p.name, doc.id as number);
  return doc.id as number;
}

const roles = async (list: { name: string; role: string; image?: string }[], unit: string) => {
  const out = [];
  for (const p of list) out.push({ person: await person(p, { unit }), role: p.role });
  return out;
};

const texts = (list: string[] | undefined) => (list ?? []).map((text) => ({ text }));

async function create(collection: any, data: Record<string, any>) {
  return payload.create({ collection, data: data as any, context, draft: false });
}

async function main() {
  // SEED_IF_EMPTY=1 (npm run cms:seed:if-empty): import only into a database that has no content yet, and
  // otherwise do nothing. Safe to run on every start-up of a new server; it never touches edited content.
  const ifEmpty = process.env.SEED_IF_EMPTY === "1";
  if (!ifEmpty && process.env.SEED_RESET !== "1") {
    console.error("This deletes all content in the database and imports the snapshot again. Re-run with SEED_RESET=1 to continue.");
    process.exit(1);
  }
  payload = await getPayload({ config });

  if (ifEmpty) {
    const [{ totalDocs: schoolCount }, { totalDocs: newsCount }] = await Promise.all([
      payload.count({ collection: "schools", overrideAccess: true }),
      payload.count({ collection: "news", overrideAccess: true }),
    ]);
    if (schoolCount || newsCount) {
      // The academic calendar is the last thing an import writes. If it is missing and nobody has an account
      // yet, an earlier import was cut off (for example by a restart), so it is safe to start it again.
      const [calendar, { totalDocs: userCount }] = await Promise.all([
        payload.findGlobal({ slug: "academic-calendar", overrideAccess: true }),
        payload.count({ collection: "users", overrideAccess: true }),
      ]);
      if (calendar?.academicYear || userCount) {
        console.log("[cms:seed] The database already has content; nothing imported.");
        return;
      }
      console.log("[cms:seed] An earlier import did not finish: importing the content snapshot again…");
    } else {
      console.log("[cms:seed] Empty database: importing the content snapshot…");
    }
  }

  console.log("Deleting existing content…");
  for (const collection of CONTENT_COLLECTIONS) await payload.delete({ collection, where: { id: { exists: true } }, context });

  console.log("People…");
  const vc = people.viceChancellor;
  await person(vc, { unit: "management" });
  const management = await roles(people.management, "management");
  const qaTeam = await roles(people.qaTeam, "quality-assurance");
  const trustees = await roles(people.trustees, "governance");
  const council = await roles(people.council, "governance");
  const guildLeaders = await roles(people.guildLeaders, "guild");
  const guildCabinet = await roles(people.guildCabinet, "guild");

  console.log("Schools…");
  for (const [i, s] of schools.schools.entries()) {
    const d = (schoolDetails.schoolDetails as Record<string, any>)[s.slug];
    // Create the school first so its staff can point at it.
    const doc = await create("schools", {
      name: s.name,
      slug: s.slug,
      generateSlug: false,
      shortName: s.shortName,
      founded: s.founded,
      tagline: s.tagline,
      description: paragraphsToLexical(s.description),
      image: await media(s.image, s.name),
      highlights: texts(s.highlights),
      dean: { title: d.dean.title },
      order: i,
      needsReview: true,
    });
    ids.schools.set(s.slug, doc.id as number);
    ids.schoolsByShort.set(s.shortName, doc.id as number);

    const staff = [];
    for (const m of d.staff) {
      staff.push({
        person: await person(m, { unit: "academic", school: doc.id }),
        role: m.role,
        department: m.department,
      });
    }
    const departments = [];
    for (const dep of s.departments) {
      const headName = d.departmentHeads?.[dep.name];
      departments.push({ name: dep.name, text: dep.text, head: headName ? await person({ name: headName, role: "Head of Department" }, { unit: "academic", school: doc.id }) : undefined });
    }
    const deanPerson = d.dean.name ? await person({ name: d.dean.name, role: d.dean.title, image: d.dean.image }, { unit: "academic", school: doc.id }) : undefined;
    await payload.update({
      collection: "schools",
      id: doc.id,
      data: {
        departments,
        staff,
        dean: { person: deanPerson, title: d.dean.title, message: paragraphsToLexical(d.dean.draftMessage), messageIsDraft: true },
        contact: { office: d.contact.office, email: d.contact.email, phone: d.contact.phone, hours: d.contact.hours },
      } as any,
      context,
    });
    for (const [j, p] of d.publications.entries()) {
      await create("publications", { title: p.title, venue: p.venue, year: p.year, type: p.type, href: p.href, school: doc.id, order: j, sample: Boolean(p.sample) });
    }
  }

  console.log("Programmes…");
  for (const p of programmes.programmes as any[]) {
    const doc = await create("programmes", {
      title: p.title,
      slug: p.slug,
      generateSlug: false,
      code: p.code,
      level: p.level,
      school: ids.schools.get(p.school),
      duration: p.duration,
      fees: p.fees,
      modes: p.modes,
      intakes: p.intakes,
      overview: p.overview,
      careers: p.careers,
      subjects: texts(p.subjects),
      structure: p.structure ?? [],
      registration: p.registration,
      needsReview: true,
    });
    ids.programmes.set(p.slug, doc.id as number);
  }

  console.log("News…");
  // Oldest first, so the newest article is also the newest record.
  for (const a of [...news.articles].reverse() as any[]) {
    const gallery = [];
    for (const g of a.gallery ?? []) gallery.push({ image: await media(g.src, g.alt), alt: g.alt });
    const doc = await create("news", {
      title: a.title,
      slug: a.slug,
      generateSlug: false,
      date: toDateValue(a.date),
      category: a.category,
      excerpt: a.excerpt,
      image: await media(a.image, a.imageAlt),
      imageAlt: a.imageAlt,
      body: paragraphsToLexical(a.body),
      highlights: a.highlights ?? [],
      gallery,
      externalUrl: a.externalUrl,
      _status: "published",
    });
    ids.news.set(a.slug, doc.id as number);
  }

  console.log("Events, stories, vacancies…");
  for (const e of events.events) {
    await create("events", {
      title: e.title,
      slug: e.slug,
      generateSlug: false,
      date: toDateValue(e.date),
      time: e.time,
      location: e.location,
      category: e.category,
      summary: e.summary,
      description: paragraphsToLexical(e.description),
      image: await media(e.image, e.title),
      needsReview: true,
      _status: "published",
    });
  }
  for (const s of stories.stories) {
    await create("stories", {
      name: s.name,
      slug: s.slug,
      generateSlug: false,
      programme: ids.programmes.get(s.programme),
      stage: s.stage,
      from: s.from,
      quote: s.quote,
      summary: s.summary,
      image: await media(s.image, s.imageAlt),
      imageAlt: s.imageAlt,
      day: s.day,
      body: s.body,
      sample: Boolean(s.sample),
      _status: "published",
    });
  }
  for (const v of careers.vacancies as any[]) {
    await create("vacancies", {
      title: v.title,
      slug: v.slug,
      generateSlug: false,
      department: v.department,
      type: v.type,
      location: v.location,
      deadline: parseDeadline(v.deadline).toISOString(),
      summary: v.summary,
      requirements: texts(v.requirements),
      pdf: await media(v.pdf, v.title),
      _status: "published",
    });
  }

  console.log("Scholarships, research, gallery, partners, tour, newsletters…");
  for (const [i, s] of opportunities.scholarships.entries() as any) {
    await create("scholarships", {
      title: s.title,
      value: s.value,
      audience: s.for,
      criteria: texts(s.criteria),
      deadline: s.deadline,
      href: s.href,
      order: i,
      needsReview: !/HESFB|instalment|employer|sponsor/i.test(s.title),
    });
  }
  for (const [i, c] of research.researchCentres.entries()) {
    await create("research-centres", { name: c.name, school: ids.schools.get(c.school), focus: c.focus, themes: c.themes, order: i, needsReview: true });
  }
  for (const [i, p] of research.researchProjects.entries()) {
    await create("research-projects", { title: p.title, text: p.text, school: ids.schools.get(p.school), status: p.status, news: ids.news.get(p.news), order: i });
  }
  for (const [i, g] of gallery.gallery.entries()) {
    await create("gallery", { image: await media(g.image, g.description || g.title), title: g.title, description: g.description, album: g.album, order: i });
  }
  for (const [i, p] of (partners.partners as any[]).entries()) {
    await create("partners", { name: p.name, country: p.country, logo: await media(p.logo, `${p.name} logo`), dark: Boolean(p.dark), order: i });
  }
  for (const [i, t] of virtualTour.tourStops.entries()) {
    await create("tour-stops", {
      title: t.title,
      slug: t.slug,
      generateSlug: false,
      area: t.area,
      image: await media(t.image, t.alt),
      alt: t.alt,
      text: t.text,
      facts: t.facts,
      order: i,
      needsReview: true,
    });
  }
  for (const n of university.newsletters) {
    // The PDF is required. If it isn't on this machine (they're not in git), skip it; it can be uploaded in the admin.
    const file = await media(n.file, n.title);
    if (!file) {
      console.warn(`  ! skipped newsletter "${n.title}" (no PDF)`);
      continue;
    }
    await create("newsletters", { title: n.title, file, date: toDateValue(monthToIso(n.date)) });
  }

  console.log("Pages…");
  const g = (slug: any, data: Record<string, any>) => payload.updateGlobal({ slug, data: data as any, context });
  const director = async (d: { name: string; role: string; image?: string }) => ({ person: await person(d, { unit: "other" }), role: d.role });

  await g("site-settings", {
    name: site.site.name,
    shortName: site.site.shortName,
    motto: site.site.motto,
    url: site.site.url,
    description: site.site.description,
    applyUrl: site.site.applyUrl,
    chatUrl: site.site.chatUrl,
    policiesUrl: site.site.policiesUrl,
    currentIntake: site.site.currentIntake,
    // The tel: links are rebuilt from the numbers when the content is pulled.
    contact: Object.fromEntries(Object.entries(site.site.contact).filter(([k]) => !k.endsWith("Href"))),
    whatsapp: site.site.whatsapp,
    social: site.site.social,
    portals: site.portals,
  });

  const mainNav = [];
  for (const m of navigation.mainNav as any[]) {
    mainNav.push({
      label: m.label,
      href: m.href,
      intro: m.intro,
      columns: m.columns,
      feature: m.feature ? { ...m.feature, image: await media(m.feature.image, m.feature.title) } : undefined,
    });
  }
  await g("navigation", { mainNav, audienceLinks: navigation.audienceLinks, footerNav: navigation.footerNav });

  await g("homepage", {
    proofPoints: proof.proofPoints,
    excellenceStories: proof.excellenceSlugs.map((s) => ids.news.get(s)).filter(Boolean),
    researchPillars: await Promise.all(proof.researchPillars.map(async (p) => ({ ...p, image: await media(p.image, p.title) }))),
  });

  await g("about-university", {
    mission: university.mission,
    vision: university.vision,
    coreValues: university.coreValues,
    whyKcu: university.whyKcu,
    stats: university.stats,
    factSheet: outcomes.factSheet,
    latestGraduation: (({ slug, ...g }) => ({ ...g, story: ids.news.get(slug) }))(university.latestGraduation),
    achievementStories: university.achievementSlugs.map((s) => ids.news.get(s)).filter(Boolean),
    history: university.history,
    accreditations: university.accreditations,
    recognition: outcomes.recognition,
  });

  await g("leadership", {
    viceChancellor: { person: peopleByName.get(vc.name), message: paragraphsToLexical(vc.message) },
    strategicPriorities: audiences.strategicPriorities,
    management,
    trustees,
    council,
    guildLeaders,
    guildCabinet,
    qaTeam,
  });

  await g("admissions", {
    intakes: university.intakes,
    applicationSteps: university.applicationSteps,
    joinSteps: university.joinSteps,
    requiredDocuments: texts(university.requiredDocuments),
    entryRequirements: Object.fromEntries(Object.entries(programmes.entryRequirements).map(([k, v]) => [k, texts(v)])),
    funding: university.funding,
    faqs: university.admissionFaqs,
    needsReview: true,
  });

  await g("intake-campaign", {
    name: intake.campaign.name,
    closes: toDateValue(intake.campaign.closes),
    starts: toDateValue(intake.campaign.starts),
    featured: await Promise.all(
      intake.featured.map(async (f) => ({ programme: ids.programmes.get(f.slug), tagline: f.tagline, image: await media(f.image, f.imageAlt), imageAlt: f.imageAlt })),
    ),
    flyers: await Promise.all(intake.flyers.map(async (f) => ({ title: f.title, file: await media(f.file, `${f.title} intake flyer`) }))),
  });

  const tour = campus.campusTour;
  const webm = tour.sources.find((s) => s.type === "video/webm");
  const mp4 = tour.sources.find((s) => s.type === "video/mp4");
  await g("student-life", {
    clubs: campus.clubs,
    accommodation: campus.accommodation,
    supportServices: campus.supportServices,
    campusTour: {
      title: tour.title,
      caption: tour.caption,
      videoWebm: await media(webm?.src, tour.title),
      videoMp4: await media(mp4?.src, tour.title),
      poster: await media(tour.poster, tour.caption),
      duration: tour.duration,
    },
    needsReview: true,
  });

  await g("students-parents", {
    studentPortals: audiences.studentPortals,
    studentTasks: audiences.studentTasks,
    feeSteps: audiences.feeSteps,
    studentSupport: audiences.studentSupport,
    parentReasons: audiences.parentReasons,
    parentFaqs: audiences.parentFaqs,
    needsReview: true,
  });

  await g("library", { librarian: await director(audiences.library.librarian), hours: audiences.library.hours, services: audiences.library.services, needsReview: true });

  await g("research-page", {
    director: await director(research.researchDirector),
    researchAreas: campus.researchAreas,
    researchSupport: research.researchSupport,
    needsReview: true,
  });

  const pg = opportunities.postgraduate;
  await g("postgraduate", {
    intro: pg.intro,
    status: pg.status,
    director: await director(pg.director),
    programmes: pg.programmes.map((p) => ({ ...p, school: ids.schoolsByShort.get(p.school) })),
    needsReview: true,
  });

  await g("alumni-page", opportunities.alumni);

  await g("outcomes-press", {
    outcomeStats: outcomes.outcomeStats,
    outcomesNote: outcomes.outcomesNote,
    destinations: outcomes.destinations.map((d) => ({ school: ids.schoolsByShort.get(d.school), roles: d.roles })),
    pressContact: { person: await person(outcomes.pressContact), role: outcomes.pressContact.role, email: outcomes.pressContact.email },
    brandAssets: await Promise.all(outcomes.brandAssets.map(async (b) => ({ label: b.label, file: await media(b.href, b.label) }))),
    brandColours: outcomes.brandColours,
    needsReview: true,
  });

  await g("academic-calendar", {
    academicYear: calendar.academicYear,
    // Typed loosely: the snapshot has no terms while the official calendar is awaited.
    terms: (calendar.calendarTerms as any[]).map((t) => ({
      name: t.name,
      summary: t.summary,
      items: t.items.map((i: any) => ({ title: i.title, start: toDateValue(i.start), end: i.end ? toDateValue(i.end) : undefined, kind: i.kind })),
    })),
    needsReview: true,
  });

  console.log(`Done: ${mediaByPath.size} files, ${peopleByName.size} people.`);
}

/** "September 2026" -> "2026-09-01" */
function monthToIso(label: string) {
  const d = new Date(`1 ${label} 00:00 UTC`);
  if (Number.isNaN(d.getTime())) throw new Error(`Bad month: ${label}`);
  return d.toISOString().slice(0, 10);
}

// `payload run` exits once this module has loaded, so wait for the work at the top level.
try {
  await main();
  process.exit(0);
} catch (err) {
  console.error(err);
  process.exit(1);
}
