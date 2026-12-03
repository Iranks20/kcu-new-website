// Content for the Current students hub, Parents & sponsors page and the Library page. Edited in the admin (Pages →
// Students & parents, Pages → Library, Pages → Leadership & governance → Strategic priorities); this file reads the
// snapshot in ./data/audiences.json, which `npm run cms:pull` refreshes from the database before every build.
// Never publish bank account numbers here without Finance Office sign-off.

import data from "./data/audiences.json";
import type { Message } from "./people";

export const studentPortals: { label: string; text: string; href: string }[] = data.studentPortals;

export const studentTasks: { title: string; text: string; href: string }[] = data.studentTasks;

export const feeSteps: { title: string; text: string }[] = data.feeSteps;

export const studentSupport: { title: string; text: string }[] = data.studentSupport;

export const parentReasons: { title: string; text: string }[] = data.parentReasons;

export const parentFaqs: { q: string; a: string }[] = data.parentFaqs;

type Library = {
  librarian: { name: string; role: string; image: string };
  hours: { days: string; time: string }[];
  services: { title: string; text: string }[];
  welcome?: string[];
  theme?: string;
  vision?: string;
  mission?: string;
  values?: { title: string; text: string }[];
  eResourceSteps?: string[];
  rules?: string[];
  faqs?: { q: string; a: string }[];
};
export const library: Library = data.library as Library;

const extra = data as {
  deanOfStudents?: typeof deanOfStudents;
  counselling?: typeof counselling;
  graduation?: typeof graduation;
};

/** The Dean of Students section of the Current students page. */
export const deanOfStudents: {
  intro: string;
  message?: Message;
  commitments: { title: string; text: string }[];
  studentActions: string[];
  officeAreas: string[];
} = extra.deanOfStudents ?? { intro: "", commitments: [], studentActions: [], officeAreas: [] };

/** The Counselling and Guidance page (/students/counselling). */
export const counselling: {
  intro: string;
  message?: Message;
  vision: string;
  mission: string;
  values: string[];
  channels: string[];
  concernAreas: { title: string; summary: string; items: string[] }[];
  location: string;
  days: string;
  time: string;
  closing: string;
} = extra.counselling ?? { intro: "", vision: "", mission: "", values: [], channels: [], concernAreas: [], location: "", days: "", time: "", closing: "" };

/** The Graduation page (/students/graduation). */
export const graduation: {
  intro: string;
  eligibility: string;
  clearanceText: string;
  clearanceOffices: string[];
  clearanceForm: string;
  fees: { label: string; value: string; covers: string }[];
  listTitle: string;
  listText: string;
  listNote: string;
  listFile: string;
  checklist: string[];
  guidelines: string[];
} = extra.graduation ?? {
  intro: "",
  eligibility: "",
  clearanceText: "",
  clearanceOffices: [],
  clearanceForm: "",
  fees: [],
  listTitle: "",
  listText: "",
  listNote: "",
  listFile: "",
  checklist: [],
  guidelines: [],
};

/** Strategic priorities, as set out in the Vice Chancellor's message. */
export const strategicPriorities: { title: string; text: string }[] = data.strategicPriorities;
