// Scholarships, postgraduate plans and alumni content. Edited in the admin (Admissions & Students → Scholarships &
// funding, Pages → Postgraduate and Pages → Alumni); this file reads the snapshot in ./data/opportunities.json, which
// `npm run cms:pull` refreshes from the database before every build. Award values, criteria, deadlines and proposed
// programmes ticked "Needs confirming" in the admin must be confirmed by the responsible office.

import data from "./data/opportunities.json";

export type Scholarship = {
  title: string;
  value: string;
  for: string;
  criteria: string[];
  deadline: string;
  href?: string;
};

export const scholarships = data.scholarships as Scholarship[];

export type ProposedProgramme = { title: string; school: string; duration: string; mode: string; text: string };

export const postgraduate: { intro: string; status: string; director: { name: string; role: string }; programmes: ProposedProgramme[] } =
  data.postgraduate;

export const alumni: {
  graduates: string;
  ceremonies: string;
  benefits: { title: string; text: string }[];
  /** Entries with `sample: true` are fictional, to be replaced with real, consented profiles. */
  spotlight: { name: string; programme: string; now: string; quote: string; image?: string; sample?: boolean }[];
} = data.alumni;
