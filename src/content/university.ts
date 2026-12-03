// About the University, admissions and key facts. Edited in the admin (Pages → About the University, Admissions,
// and News & Events → Newsletters); this file reads the snapshot in ./data/university.json, which
// `npm run cms:pull` refreshes from the database before every build.

import data from "./data/university.json";
import { partners } from "./partners";
import { programmes } from "./programmes";

/** Stat values can contain {programmes} or {partners}, which show the live counts. */
export const stats: { value: string; label: string }[] = data.stats.map((s) => ({
  ...s,
  value: s.value.replace("{programmes}", String(programmes.length)).replace("{partners}", String(partners.length)),
}));

export const mission: string = data.mission;
export const vision: string = data.vision;

export const coreValues: { title: string; text: string }[] = data.coreValues;

export const history: { year: string; title: string; text: string }[] = data.history;

export const whyKcu: { title: string; text: string }[] = data.whyKcu;

export const intakes: { name: string; status: string; opens: string; closes: string; starts: string }[] = data.intakes;

export const applicationSteps: { title: string; text: string }[] = data.applicationSteps;

export const requiredDocuments: string[] = data.requiredDocuments;

export const admissionFaqs: { q: string; a: string }[] = data.admissionFaqs;

export const funding = data.funding as { title: string; text: string; href?: string }[];

export const newsletters: { title: string; file: string; size: string; date: string }[] = data.newsletters;

/** Credentials shown wherever applicants decide whether to trust us. */
export const accreditations: { title: string; text: string }[] = data.accreditations;

export const latestGraduation: { name: string; date: string; graduates: string; doctors: string; countries: string[]; slug: string } =
  data.latestGraduation;

/** Recent student achievements, each backed by a news story. */
export const achievementSlugs: string[] = data.achievementSlugs;

export const joinSteps: { title: string; text: string }[] = data.joinSteps;

/** How fees work (Admissions page). Programme fees themselves are on each programme. */
export const feesInfo: { intro: string; info: string; responsibilities: string[]; categories: string[] } = (data as { fees?: typeof feesInfo }).fees ?? {
  intro: "",
  info: "",
  responsibilities: [],
  categories: [],
};
