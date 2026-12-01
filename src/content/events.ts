// Events. Edited in the admin (News & Events → Events); this file reads the snapshot in ./data/events.json,
// which `npm run cms:pull` refreshes from the database before every build.

import data from "./data/events.json";

export type UniEvent = {
  slug: string;
  title: string;
  /** ISO date, YYYY-MM-DD */
  date: string;
  time: string;
  location: string;
  category: "Admissions" | "Academic" | "Public Lecture" | "Student Life" | "Ceremony";
  summary: string;
  description: string[];
  image: string;
};

export const events = data.events as UniEvent[];

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}
