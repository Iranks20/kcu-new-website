// Leadership, governance, the Student Guild and the QA team. Edited in the admin (Pages → Leadership & governance,
// with each person's details under People); this file reads the snapshot in ./data/people.json, which
// `npm run cms:pull` refreshes from the database before every build.

import data from "./data/people.json";

export type Person = { name: string; role: string; image?: string; bio?: string[] };

/** A signed message on a page (Guild President, Dean of Students, QA Director…), set in the admin. */
export type Message = { name: string; role: string; image?: string; heading: string; message: string[]; signOff: string };

export const viceChancellor: Person & { image: string; message: string[] } = data.viceChancellor;

export const management = data.management as Person[];
export const trustees = data.trustees as Person[];
export const council = data.council as Person[];
export const guildLeaders = data.guildLeaders as Person[];
export const guildCabinet = data.guildCabinet as Person[];
export const qaTeam = data.qaTeam as Person[];

/** The Quality Assurance page (/about/quality-assurance). */
export const qualityAssurance: { intro: string; message?: Message; functions: { title: string; text: string }[] } = (
  data as { qualityAssurance?: typeof qualityAssurance }
).qualityAssurance ?? { intro: "", functions: [] };

export type DirectoryEntry = Person & { unit: string; department?: string };

/** Strips titles so "Mr. X" and "Dr. X" are recognised as the same person. */
export const bareName = (name: string) => name.replace(/^((Rt\.|Hon\.|HE\.|Dr\.|Prof\.|Assoc\.|Mr\.|Mrs\.|Ms\.|Eng\.)\s*)+/g, "").replace(/\s*\(.*\)$/, "").trim().toLowerCase();

/** Everyone with a confirmed name, grouped by unit, for the staff directory. */
export function staffDirectory(academic: { unit: string; people: { name?: string; role: string; department?: string; image?: string }[] }[]): DirectoryEntry[] {
  const seen = new Set<string>();
  const entries: DirectoryEntry[] = [];
  const add = (e: DirectoryEntry) => {
    const key = bareName(e.name);
    if (seen.has(key)) return;
    seen.add(key);
    entries.push(e);
  };
  management.forEach((p) => add({ ...p, unit: "University Management" }));
  qaTeam.forEach((p) => add({ ...p, unit: "Quality Assurance" }));
  academic.forEach(({ unit, people }) => people.forEach((p) => p.name && add({ name: p.name, role: p.role, image: p.image, department: p.department, unit })));
  return entries;
}
