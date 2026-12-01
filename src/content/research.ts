// Research centres, projects and support for the Research page. Edited in the admin (Academics → Research centres /
// Research projects, and Pages → Research); this file reads the snapshot in ./data/research.json, which
// `npm run cms:pull` refreshes from the database before every build.

import data from "./data/research.json";
import { schoolDetails } from "./school-details";
import { schools } from "./schools";

export const researchDirector: { name: string; role: string } = data.researchDirector;

export type ResearchCentre = { name: string; school: string; focus: string; themes: string[] };

export const researchCentres = data.researchCentres as ResearchCentre[];

export type ResearchProject = { title: string; text: string; school: string; status: "Ongoing" | "Recognised" | "Completed"; news: string };

/** Research, innovation and competition highlights, each backed by a KCU news story. */
export const researchProjects = data.researchProjects as ResearchProject[];

/** Every school's publications and outputs, newest first, tagged with the school. */
export function allPublications() {
  return schools
    .flatMap((s) => (schoolDetails[s.slug]?.publications ?? []).map((p) => ({ ...p, school: s.shortName })))
    .sort((a, b) => b.year.localeCompare(a.year));
}

export const researchSupport: { title: string; text: string }[] = data.researchSupport;
