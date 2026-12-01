// Academic calendar. Edited in the admin (Pages → Academic calendar); this file reads the snapshot in
// ./data/calendar.json, which `npm run cms:pull` refreshes from the database before every build.

import data from "./data/calendar.json";

export type CalendarKind = "Semester" | "Registration" | "Exams" | "Holiday" | "Ceremony" | "Admissions";

export type CalendarItem = {
  title: string;
  /** ISO date, YYYY-MM-DD */
  start: string;
  /** Last day, ISO date, for ranges. */
  end?: string;
  kind: CalendarKind;
};

export type CalendarTerm = { name: string; summary: string; items: CalendarItem[] };

export const academicYear: string = data.academicYear;

export const calendarTerms = data.calendarTerms as CalendarTerm[];
