// Programmes and entry requirements. Edited in the admin (Academics → Programmes, and Pages → Admissions → Entry
// requirements); this file reads the snapshot in ./data/programmes.json, which `npm run cms:pull` refreshes from the
// database before every build. Programmes ticked "Needs confirming" in the admin contain placeholder overviews,
// careers or study modes that the school must confirm.

import data from "./data/programmes.json";

export type Level = "degree" | "diploma" | "hec" | "certificate";

export const levelLabels: Record<Level, string> = {
  degree: "Undergraduate Degree",
  diploma: "Diploma",
  hec: "Higher Education Certificate",
  certificate: "Professional Certificate",
};

export type Programme = {
  slug: string;
  code: string;
  title: string;
  level: Level;
  school: string; // school slug
  duration: string;
  fees: { local: string; international: string; per: "semester" | "course" };
  modes: string[];
  intakes: string[];
  overview: string;
  careers: string[];
  /** Subject requirements on top of the general entry requirements for the level. */
  subjects?: string[];
  /** Year-by-year outline of the programme. */
  structure?: { stage: string; text: string }[];
  /** Professional council graduates register with. */
  registration?: string;
};

export const programmes = data.programmes as Programme[];

export function getProgramme(slug: string) {
  return programmes.find((p) => p.slug === slug);
}

export function programmesBySchool(school: string) {
  return programmes.filter((p) => p.school === school);
}

export function programmesByLevel(...levels: Level[]) {
  return programmes.filter((p) => levels.includes(p.level));
}

/** Entry requirements by level, from KCU's published admission requirements. */
export const entryRequirements = data.entryRequirements as Record<Level, string[]>;
