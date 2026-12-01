// Student stories. Edited in the admin (Admissions & Students → Student stories); this file reads the snapshot in
// ./data/stories.json, which `npm run cms:pull` refreshes from the database before every build.
// Entries with `sample: true` are fictional and show an "Illustrative profile" label on the site.

import data from "./data/stories.json";

export type StudentStory = {
  slug: string;
  name: string;
  /** Programme slug, from programmes.ts */
  programme: string;
  stage: string;
  from: string;
  quote: string;
  summary: string;
  image: string;
  imageAlt: string;
  /** "A day in the life" timeline. */
  day: { time: string; text: string }[];
  body: { heading: string; text: string }[];
  sample?: boolean;
};

export const stories = data.stories as StudentStory[];

export function getStory(slug: string) {
  return stories.find((s) => s.slug === slug);
}
