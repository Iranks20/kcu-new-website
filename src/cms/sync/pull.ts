/* eslint-disable @typescript-eslint/no-explicit-any */
// Reads all content from Payload and writes src/content/data/*.json in the shapes the site's content modules
// expect. Runs before every build (npm run cms:pull) and, in development, a moment after each save in the admin.
import fs from "fs";
import path from "path";
import type { Payload } from "payload";
import { fromDateValue, formatDeadline, formatMonth } from "./dates";
import { lexicalToParagraphs } from "./lexical";

const dataDir = path.resolve(process.cwd(), "src/content/data");

type Doc = Record<string, any>;

/** Public URL of an upload: the original /public copy while it is unchanged, otherwise Payload's file URL. */
const src = (m: any): string | undefined => (m && typeof m === "object" ? m.sourcePath || m.url || undefined : undefined);
const alt = (m: any): string => (m && typeof m === "object" ? m.alt || "" : "");
const opt = <T>(v: T | null | undefined | "") => (v === null || v === "" ? undefined : v);
/** Leaves empty optional lists out, as the hand-written content did. */
const optList = <T>(v: T[] | null | undefined) => (v && v.length ? v : undefined);
const texts = (v: { text: string }[] | null | undefined) => (v ?? []).map((t) => t.text);
const tel = (phone: string | null | undefined) => (phone ? `tel:${phone.split("·")[0].replace(/\s+/g, "")}` : "");
const name = (p: any) => (p && typeof p === "object" ? p.name : undefined);
const slugOf = (d: any) => (d && typeof d === "object" ? d.slug : undefined);

/** Text typed in a textarea as paragraphs: a blank line starts a new one. */
const paras = (t: string | null | undefined): string[] =>
  t ? t.split(/\n\s*\n/).map((p) => p.replace(/\s*\n\s*/g, " ").trim()).filter(Boolean) : [];
/** A person as the site's Person type: { name, role, image?, bio? }. */
const personOut = (p: any, role?: string | null) => ({ name: p?.name, role: role ?? p?.role, image: src(p?.photo), bio: optList(paras(p?.bio)) });
/** A signed message (see messageGroup in src/globals/Pages.ts); undefined when it has no text. */
const messageOut = (m: any) =>
  m?.message
    ? { name: name(m.person) ?? "", role: m.role || m.person?.role || "", image: src(m.person?.photo), heading: m.heading ?? "", message: paras(m.message), signOff: m.signOff ?? "" }
    : undefined;
const cards = (v: any[] | null | undefined) => (v ?? []).map(({ title, text }) => ({ title, text: text ?? "" }));
const strip = (v: any): any => JSON.parse(JSON.stringify(v));

async function all(payload: Payload, collection: any, sort: string, where?: any): Promise<Doc[]> {
  const res = await payload.find({ collection, sort: sort.split(","), where, limit: 0, depth: 3, pagination: false, draft: false, overrideAccess: true });
  return res.docs as Doc[];
}
const published = { _status: { equals: "published" } };
const global = (payload: Payload, slug: any) => payload.findGlobal({ slug, depth: 3, overrideAccess: true }) as Promise<Doc>;

/** Every snapshot file's JSON text, keyed by file name (without .json). Also served to the static-site build by /api/site-snapshot. */
export async function buildSnapshot(payload: Payload): Promise<Record<string, string>> {
  const files: Record<string, unknown> = {};

  // Collections
  const [newsDocs, eventDocs, vacancyDocs, programmeDocs, schoolDocs, publicationDocs, storyDocs, scholarshipDocs, galleryDocs, partnerDocs, centreDocs, projectDocs, tourDocs, newsletterDocs] =
    await Promise.all([
      all(payload, "news", "-date,-createdAt", published),
      all(payload, "events", "date,createdAt", published),
      all(payload, "vacancies", "createdAt", published),
      all(payload, "programmes", "createdAt"),
      all(payload, "schools", "order,createdAt"),
      all(payload, "publications", "order,createdAt"),
      all(payload, "stories", "createdAt", published),
      all(payload, "scholarships", "order,createdAt"),
      all(payload, "gallery", "order,createdAt"),
      all(payload, "partners", "order,createdAt"),
      all(payload, "research-centres", "order,createdAt"),
      all(payload, "research-projects", "order,createdAt"),
      all(payload, "tour-stops", "order,createdAt"),
      all(payload, "newsletters", "-date,createdAt"),
    ]);

  // An empty or half-set-up database must never wipe the site's content.
  if (!schoolDocs.length || !programmeDocs.length || !newsDocs.length) {
    throw new Error("The database has no schools, programmes or news yet, so the content snapshot was left unchanged. Run `npm run cms:seed` first.");
  }

  files.news = {
    articles: newsDocs.map((n) => ({
      slug: n.slug,
      title: n.title,
      date: fromDateValue(n.date),
      category: n.category,
      excerpt: n.excerpt,
      image: src(n.image),
      imageAlt: n.imageAlt || alt(n.image),
      highlights: optList((n.highlights ?? []).map(({ label, value }: any) => ({ label, value }))),
      gallery: optList((n.gallery ?? []).map((g: any) => ({ src: src(g.image), alt: g.alt || alt(g.image) }))),
      body: lexicalToParagraphs(n.body),
      externalUrl: opt(n.externalUrl),
    })),
  };

  files.events = {
    events: eventDocs.map((e) => ({
      slug: e.slug,
      title: e.title,
      date: fromDateValue(e.date),
      time: e.time,
      location: e.location,
      category: e.category,
      summary: e.summary,
      description: lexicalToParagraphs(e.description),
      image: src(e.image),
    })),
  };

  files.careers = {
    vacancies: vacancyDocs.map((v) => ({
      slug: v.slug,
      title: v.title,
      department: v.department,
      type: v.type,
      location: v.location,
      deadline: formatDeadline(v.deadline),
      summary: v.summary,
      requirements: texts(v.requirements),
      pdf: src(v.pdf),
    })),
  };

  const admissions = await global(payload, "admissions");
  files.programmes = {
    programmes: programmeDocs.map((p) => ({
      slug: p.slug,
      code: p.code,
      title: p.title,
      level: p.level,
      school: slugOf(p.school),
      duration: p.duration,
      fees: { local: p.fees?.local, international: p.fees?.international, per: p.fees?.per },
      modes: p.modes ?? [],
      intakes: p.intakes ?? [],
      overview: p.overview,
      careers: p.careers ?? [],
      subjects: optList(texts(p.subjects)),
      structure: optList((p.structure ?? []).map(({ stage, text }: any) => ({ stage, text }))),
      registration: opt(p.registration),
    })),
    entryRequirements: Object.fromEntries(
      ["degree", "diploma", "hec", "certificate"].map((level) => [level, texts(admissions.entryRequirements?.[level])]),
    ),
  };

  files.schools = {
    schools: schoolDocs.map((s) => ({
      slug: s.slug,
      name: s.name,
      shortName: s.shortName,
      tagline: s.tagline,
      description: lexicalToParagraphs(s.description),
      image: src(s.image),
      founded: opt(s.founded),
      departments: (s.departments ?? []).map((d: any) => ({ name: d.name, text: d.text ?? "" })),
      highlights: texts(s.highlights),
    })),
  };

  files["school-details"] = {
    schoolDetails: Object.fromEntries(
      schoolDocs.map((s) => [
        s.slug,
        {
          dean: {
            name: name(s.dean?.person),
            title: s.dean?.title,
            image: src(s.dean?.person?.photo),
            draftMessage: lexicalToParagraphs(s.dean?.message),
          },
          staff: (s.staff ?? []).map((m: any) => ({
            name: name(m.person),
            role: m.role,
            department: opt(m.department),
            image: src(m.person?.photo),
          })),
          departmentHeads: Object.fromEntries((s.departments ?? []).filter((d: any) => d.head).map((d: any) => [d.name, name(d.head)])),
          publications: publicationDocs
            .filter((p) => (typeof p.school === "object" ? p.school?.id : p.school) === s.id)
            .map((p) => ({ title: p.title, venue: p.venue, year: p.year, type: p.type, href: opt(p.href), sample: p.sample ? true : undefined })),
          contact: {
            office: s.contact?.office ?? "",
            email: s.contact?.email ?? "",
            phone: s.contact?.phone ?? "",
            phoneHref: tel(s.contact?.phone),
            hours: s.contact?.hours ?? "",
          },
        },
      ]),
    ),
  };

  files.stories = {
    stories: storyDocs.map((s) => ({
      slug: s.slug,
      name: s.name,
      programme: slugOf(s.programme),
      stage: s.stage,
      from: s.from,
      quote: s.quote,
      summary: s.summary,
      image: src(s.image),
      imageAlt: s.imageAlt || alt(s.image),
      day: (s.day ?? []).map(({ time, text }: any) => ({ time, text })),
      body: (s.body ?? []).map(({ heading, text }: any) => ({ heading, text })),
      sample: s.sample ? true : undefined,
    })),
  };

  files.gallery = {
    gallery: galleryDocs.map((g) => ({ title: g.title, description: g.description ?? "", image: src(g.image), album: g.album })),
  };

  files.partners = {
    partners: partnerDocs.map((p) => ({ name: p.name, country: p.country, logo: src(p.logo), dark: p.dark ? true : undefined })),
  };

  files["virtual-tour"] = {
    tourStops: tourDocs.map((t) => ({
      slug: t.slug,
      title: t.title,
      area: t.area,
      image: src(t.image),
      alt: t.alt || alt(t.image),
      text: t.text,
      facts: t.facts ?? [],
    })),
  };

  // Globals
  const [siteSettings, navigation, homepage, about, leadership, campaign, studentLife, studentsParents, library, researchPage, postgraduate, alumniPage, outcomesPress, calendar] =
    await Promise.all(
      [
        "site-settings",
        "navigation",
        "homepage",
        "about-university",
        "leadership",
        "intake-campaign",
        "student-life",
        "students-parents",
        "library",
        "research-page",
        "postgraduate",
        "alumni-page",
        "outcomes-press",
        "academic-calendar",
      ].map((slug) => global(payload, slug)),
    );

  const c = siteSettings.contact ?? {};
  files.site = {
    site: {
      name: siteSettings.name,
      shortName: siteSettings.shortName,
      motto: siteSettings.motto,
      url: siteSettings.url,
      description: siteSettings.description,
      applyUrl: siteSettings.applyUrl,
      chatUrl: siteSettings.chatUrl ?? "",
      contact: {
        phone: c.phone,
        phoneHref: tel(c.phone),
        phone2: c.phone2 ?? "",
        phone2Href: tel(c.phone2),
        email: c.email,
        email2: c.email2 ?? "",
        admissionsEmail: c.admissionsEmail ?? "",
        careersEmail: c.careersEmail ?? "",
        alumniEmail: c.alumniEmail ?? "",
        address: c.address,
        mapUrl: c.mapUrl ?? "",
        hours: c.hours ?? "",
      },
      whatsapp: {
        number: siteSettings.whatsapp?.number ?? "",
        display: siteSettings.whatsapp?.display ?? "",
        message: siteSettings.whatsapp?.message ?? "",
      },
      social: {
        x: siteSettings.social?.x ?? "",
        facebook: siteSettings.social?.facebook ?? "",
        linkedin: siteSettings.social?.linkedin ?? "",
        youtube: siteSettings.social?.youtube ?? "",
      },
      policiesUrl: siteSettings.policiesUrl ?? "",
      currentIntake: { name: siteSettings.currentIntake?.name, status: siteSettings.currentIntake?.status },
    },
    portals: (siteSettings.portals ?? []).map(({ label, href }: any) => ({ label, href })),
  };

  const links = (v: any[] | null | undefined) => (v ?? []).map(({ label, href }: any) => ({ label, href }));
  files.navigation = {
    audienceLinks: links(navigation.audienceLinks),
    mainNav: (navigation.mainNav ?? []).map((m: any) => ({
      label: m.label,
      href: m.href,
      intro: m.intro ?? "",
      columns: (m.columns ?? []).map((col: any) => ({ title: col.title, links: links(col.links) })),
      feature: m.feature?.title
        ? { title: m.feature.title, text: m.feature.text ?? "", href: m.feature.href ?? "", image: src(m.feature.image) }
        : undefined,
    })),
    footerNav: (navigation.footerNav ?? []).map((col: any) => ({ title: col.title, links: links(col.links) })),
  };

  files.proof = {
    proofPoints: (homepage.proofPoints ?? []).map((p: any) => ({ big: p.big, line: p.line, source: p.source, href: opt(p.href) })),
    excellenceSlugs: (homepage.excellenceStories ?? []).map(slugOf).filter(Boolean),
    researchPillars: (homepage.researchPillars ?? []).map((p: any) => ({ title: p.title, text: p.text ?? "", image: src(p.image), href: p.href ?? "" })),
  };

  const vcPerson = leadership.viceChancellor?.person;
  const roleList = (v: any[] | null | undefined) => (v ?? []).map((m: any) => personOut(m.person, m.role));
  files.people = {
    viceChancellor: { ...personOut(vcPerson), message: lexicalToParagraphs(leadership.viceChancellor?.message) },
    management: roleList(leadership.management),
    trustees: roleList(leadership.trustees),
    council: roleList(leadership.council),
    guildLeaders: roleList(leadership.guildLeaders),
    guildCabinet: roleList(leadership.guildCabinet),
    qaTeam: roleList(leadership.qaTeam),
    qualityAssurance: {
      intro: leadership.qualityAssurance?.intro ?? "",
      message: messageOut(leadership.qualityAssurance?.message),
      functions: cards(leadership.qualityAssurance?.functions),
    },
  };

  const newsletters = await Promise.all(
    newsletterDocs.map(async (n) => ({
      title: n.title,
      file: src(n.file),
      size: n.file?.filesize ? `${Math.round(n.file.filesize / 1048576)} MB` : "",
      date: formatMonth(n.date),
    })),
  );
  const g = about.latestGraduation ?? {};
  files.university = {
    stats: (about.stats ?? []).map(({ value, label }: any) => ({ value, label })),
    mission: about.mission,
    vision: about.vision,
    coreValues: cards(about.coreValues),
    history: (about.history ?? []).map(({ year, title, text }: any) => ({ year, title, text: text ?? "" })),
    whyKcu: cards(about.whyKcu),
    intakes: (admissions.intakes ?? []).map(({ name, status, opens, closes, starts }: any) => ({ name, status, opens: opens ?? "", closes: closes ?? "", starts: starts ?? "" })),
    applicationSteps: cards(admissions.applicationSteps),
    requiredDocuments: texts(admissions.requiredDocuments),
    admissionFaqs: (admissions.faqs ?? []).map(({ q, a }: any) => ({ q, a })),
    funding: (admissions.funding ?? []).map(({ title, text, href }: any) => ({ title, text: text ?? "", href: opt(href) })),
    newsletters,
    accreditations: cards(about.accreditations),
    latestGraduation: { name: g.name ?? "", date: g.date ?? "", graduates: g.graduates ?? "", doctors: g.doctors ?? "", countries: g.countries ?? [], slug: slugOf(g.story) ?? "" },
    achievementSlugs: (about.achievementStories ?? []).map(slugOf).filter(Boolean),
    joinSteps: cards(admissions.joinSteps),
    fees: {
      intro: admissions.feesIntro ?? "",
      info: admissions.feesInfo ?? "",
      responsibilities: texts(admissions.feeResponsibilities),
      categories: texts(admissions.feeCategories),
    },
  };

  files.outcomes = {
    outcomeStats: (outcomesPress.outcomeStats ?? []).map(({ value, label }: any) => ({ value, label })),
    outcomesNote: outcomesPress.outcomesNote ?? "",
    destinations: (outcomesPress.destinations ?? []).map((d: any) => ({ school: d.school?.shortName, roles: d.roles ?? [] })),
    recognition: (about.recognition ?? []).map(({ name, text, short }: any) => ({ name, text: text ?? "", short })),
    pressContact: { ...personOut(outcomesPress.pressContact?.person, outcomesPress.pressContact?.role), email: outcomesPress.pressContact?.email ?? "" },
    factSheet: (about.factSheet ?? []).map(({ label, value }: any) => ({ label, value })),
    brandAssets: (outcomesPress.brandAssets ?? []).map((b: any) => ({ label: b.label, href: src(b.file) })),
    brandColours: (outcomesPress.brandColours ?? []).map(({ name, hex }: any) => ({ name, hex })),
  };

  const tour = studentLife.campusTour ?? {};
  files.campus = {
    clubs: (studentLife.clubs ?? []).map(({ name, type, text }: any) => ({ name, type, text: text ?? "" })),
    researchAreas: cards(researchPage.researchAreas),
    accommodation: (studentLife.accommodation ?? []).map(({ name, price, text }: any) => ({ name, price, text: text ?? "" })),
    supportServices: cards(studentLife.supportServices),
    campusTour: {
      title: tour.title ?? "",
      caption: tour.caption ?? "",
      sources: [
        tour.videoWebm && { src: src(tour.videoWebm), type: "video/webm" },
        tour.videoMp4 && { src: src(tour.videoMp4), type: "video/mp4" },
      ].filter(Boolean),
      poster: src(tour.poster) ?? "",
      duration: tour.duration ?? "",
    },
    guild: {
      intro: studentLife.guild?.intro ?? "",
      about: paras(studentLife.guild?.about),
      areas: texts(studentLife.guild?.areas),
      message: messageOut(studentLife.guild?.message),
    },
  };

  files.audiences = {
    studentPortals: (studentsParents.studentPortals ?? []).map(({ label, text, href }: any) => ({ label, text: text ?? "", href })),
    studentTasks: (studentsParents.studentTasks ?? []).map(({ title, text, href }: any) => ({ title, text: text ?? "", href: href ?? "" })),
    feeSteps: cards(studentsParents.feeSteps),
    studentSupport: cards(studentsParents.studentSupport),
    parentReasons: cards(studentsParents.parentReasons),
    parentFaqs: (studentsParents.parentFaqs ?? []).map(({ q, a }: any) => ({ q, a })),
    library: {
      librarian: personOut(library.librarian?.person, library.librarian?.role),
      hours: (library.hours ?? []).map(({ days, time }: any) => ({ days, time })),
      services: cards(library.services),
      welcome: paras(library.welcome),
      theme: library.theme ?? "",
      vision: library.vision ?? "",
      mission: library.mission ?? "",
      values: cards(library.values),
      eResourceSteps: texts(library.eResourceSteps),
      rules: texts(library.rules),
      faqs: (library.faqs ?? []).map(({ q, a }: any) => ({ q, a })),
    },
    strategicPriorities: cards(leadership.strategicPriorities),
    deanOfStudents: {
      intro: studentsParents.deanOfStudents?.intro ?? "",
      message: messageOut(studentsParents.deanOfStudents?.message),
      commitments: cards(studentsParents.deanOfStudents?.commitments),
      studentActions: texts(studentsParents.deanOfStudents?.studentActions),
      officeAreas: texts(studentsParents.deanOfStudents?.officeAreas),
    },
    counselling: (({ counselling: c = {} }: any) => ({
      intro: c.intro ?? "",
      message: messageOut(c.message),
      vision: c.vision ?? "",
      mission: c.mission ?? "",
      values: texts(c.values),
      channels: texts(c.channels),
      concernAreas: (c.concernAreas ?? []).map((a: any) => ({ title: a.title, summary: a.summary ?? "", items: texts(a.items) })),
      location: c.location ?? "",
      days: c.days ?? "",
      time: c.time ?? "",
      closing: c.closing ?? "",
    }))(studentsParents),
    graduation: (({ graduation: g = {} }: any) => ({
      intro: g.intro ?? "",
      eligibility: g.eligibility ?? "",
      clearanceText: g.clearanceText ?? "",
      clearanceOffices: texts(g.clearanceOffices),
      clearanceForm: src(g.clearanceForm) ?? "",
      fees: (g.fees ?? []).map(({ label, value, covers }: any) => ({ label, value, covers: covers ?? "" })),
      listTitle: g.listTitle ?? "",
      listText: g.listText ?? "",
      listNote: g.listNote ?? "",
      listFile: src(g.listFile) ?? "",
      checklist: texts(g.checklist),
      guidelines: texts(g.guidelines),
    }))(studentsParents),
  };

  files.research = {
    researchDirector: { name: name(researchPage.director?.person), role: researchPage.director?.role ?? "" },
    researchCentres: centreDocs.map((c) => ({ name: c.name, school: slugOf(c.school), focus: c.focus, themes: c.themes ?? [] })),
    researchProjects: projectDocs.map((p) => ({ title: p.title, text: p.text, school: slugOf(p.school), status: p.status, news: slugOf(p.news) ?? "" })),
    researchSupport: cards(researchPage.researchSupport),
  };

  files.opportunities = {
    scholarships: scholarshipDocs.map((s) => ({ title: s.title, value: s.value, for: s.audience, criteria: texts(s.criteria), deadline: s.deadline, href: opt(s.href) })),
    postgraduate: {
      intro: postgraduate.intro ?? "",
      status: postgraduate.status ?? "",
      director: { name: name(postgraduate.director?.person), role: postgraduate.director?.role ?? "" },
      programmes: (postgraduate.programmes ?? []).map((p: any) => ({ title: p.title, school: p.school?.shortName ?? "", duration: p.duration ?? "", mode: p.mode ?? "", text: p.text ?? "" })),
    },
    alumni: {
      graduates: alumniPage.graduates ?? "",
      ceremonies: alumniPage.ceremonies ?? "",
      benefits: cards(alumniPage.benefits),
      spotlight: (alumniPage.spotlight ?? []).map((s: any) => ({ name: s.name, programme: s.programme ?? "", now: s.now ?? "", quote: s.quote ?? "", image: src(s.photo), sample: s.sample ? true : undefined })),
    },
  };

  files.calendar = {
    academicYear: calendar.academicYear,
    calendarTerms: (calendar.terms ?? []).map((t: any) => ({
      name: t.name,
      summary: t.summary ?? "",
      items: (t.items ?? []).map((i: any) => ({ title: i.title, start: fromDateValue(i.start), end: i.end ? fromDateValue(i.end) : undefined, kind: i.kind })),
    })),
  };

  files.intake = {
    campaign: { name: campaign.name, closes: fromDateValue(campaign.closes), starts: fromDateValue(campaign.starts) },
    featured: (campaign.featured ?? [])
      .filter((f: any) => slugOf(f.programme))
      .map((f: any) => ({ slug: slugOf(f.programme), tagline: f.tagline, image: src(f.image), imageAlt: f.imageAlt || alt(f.image) })),
    flyers: (campaign.flyers ?? []).map((f: any) => ({ title: f.title, file: src(f.file) })),
  };

  return Object.fromEntries(Object.entries(files).map(([file, data]) => [file, JSON.stringify(strip(data), null, 2) + "\n"]));
}

/** Writes the snapshot files that changed, so the dev server reloads only what it needs to. Returns their names. */
export function writeSnapshot(snapshot: Record<string, string>): string[] {
  fs.mkdirSync(dataDir, { recursive: true });
  const changed: string[] = [];
  for (const [file, text] of Object.entries(snapshot)) {
    if (!/^[a-z-]+$/.test(file)) throw new Error(`Unexpected snapshot file name: ${file}`);
    const target = path.join(dataDir, `${file}.json`);
    if (fs.existsSync(target) && fs.readFileSync(target, "utf8") === text) continue;
    fs.writeFileSync(target, text);
    changed.push(file);
  }
  return changed;
}

export async function pullContent(payload: Payload): Promise<string[]> {
  return writeSnapshot(await buildSnapshot(payload));
}
