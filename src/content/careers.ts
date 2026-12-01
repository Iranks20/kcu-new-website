// Job vacancies. Edited in the admin (Careers → Vacancies); this file reads the snapshot in ./data/careers.json,
// which `npm run cms:pull` refreshes from the database before every build.

import data from "./data/careers.json";

export type Vacancy = {
  slug: string;
  title: string;
  department: string;
  type: string;
  location: string;
  /** e.g. "31-Jul-2026 5:00pm" (East Africa Time) */
  deadline: string;
  summary: string;
  requirements: string[];
  pdf?: string;
};

export const vacancies = data.vacancies as Vacancy[];
