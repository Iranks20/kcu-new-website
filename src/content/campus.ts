// Student life content: clubs, accommodation, support services and the campus video. Edited in the admin (Pages →
// Campus life, and Pages → Research → Research areas); this file reads the snapshot in ./data/campus.json, which
// `npm run cms:pull` refreshes from the database before every build.

import data from "./data/campus.json";
import type { Message } from "./people";

export const clubs: { name: string; type: string; text: string }[] = data.clubs;

export const researchAreas: { title: string; text: string }[] = data.researchAreas;

export const accommodation: { name: string; price: string; text: string }[] = data.accommodation;

export const supportServices: { title: string; text: string }[] = data.supportServices;

export const campusTour: {
  title: string;
  caption: string;
  /** Compressed copy first; the MP4 is the fallback for browsers without WebM. */
  sources: { src: string; type: string }[];
  poster: string;
  duration: string;
} = data.campusTour;

/** The Student Guild section of the Campus life page (the leaders themselves are in people.ts). */
export const guild: { intro: string; about: string[]; areas: string[]; message?: Message } = (data as { guild?: typeof guild }).guild ?? {
  intro: "",
  about: [],
  areas: [],
};
