// Content for the Current students hub, Parents & sponsors page and the Library page. Edited in the admin (Pages →
// Students & parents, Pages → Library, Pages → Leadership & governance → Strategic priorities); this file reads the
// snapshot in ./data/audiences.json, which `npm run cms:pull` refreshes from the database before every build.
// Never publish bank account numbers here without Finance Office sign-off.

import data from "./data/audiences.json";

export const studentPortals: { label: string; text: string; href: string }[] = data.studentPortals;

export const studentTasks: { title: string; text: string; href: string }[] = data.studentTasks;

export const feeSteps: { title: string; text: string }[] = data.feeSteps;

export const studentSupport: { title: string; text: string }[] = data.studentSupport;

export const parentReasons: { title: string; text: string }[] = data.parentReasons;

export const parentFaqs: { q: string; a: string }[] = data.parentFaqs;

export const library: {
  librarian: { name: string; role: string; image: string };
  hours: { days: string; time: string }[];
  services: { title: string; text: string }[];
} = data.library;

/** Strategic priorities, as set out in the Vice Chancellor's message. */
export const strategicPriorities: { title: string; text: string }[] = data.strategicPriorities;
