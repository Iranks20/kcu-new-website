// Schools. Edited in the admin (Academics → Schools); this file reads the snapshot in ./data/schools.json,
// which `npm run cms:pull` refreshes from the database before every build.

import data from "./data/schools.json";

export type School = {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string[];
  image: string;
  founded?: string;
  departments: { name: string; text: string }[];
  highlights: string[];
};

export const schools = data.schools as School[];

export function getSchool(slug: string) {
  return schools.find((s) => s.slug === slug);
}
