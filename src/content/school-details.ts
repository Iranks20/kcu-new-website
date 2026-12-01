// Per-school content for the school pages: dean's welcome, staff, publications and contacts. Edited in the admin
// (Academics → Schools, and Academics → Publications); this file reads the snapshot in ./data/school-details.json,
// which `npm run cms:pull` refreshes from the database before every build.
//
// Entries marked `sample: true`, and every `draftMessage`, are placeholder content that the school must confirm.
// Staff without a confirmed name are listed by role only; we never invent names for real positions.

import data from "./data/school-details.json";

export type StaffMember = { name?: string; role: string; department?: string; image?: string };

export type Publication = {
  title: string;
  /** Journal, conference or event. */
  venue: string;
  year: string;
  type: "Journal article" | "Conference paper" | "Conference presentation" | "Innovation" | "Report" | "Book chapter";
  /** Internal news story or external link backing the entry. */
  href?: string;
  /** Illustrative entry for the presentation, not a real publication. */
  sample?: boolean;
};

export type SchoolDetails = {
  dean: {
    name?: string;
    title: string;
    image?: string;
    /** Drafted for the presentation; to be approved or rewritten by the dean. */
    draftMessage: string[];
  };
  staff: StaffMember[];
  departmentHeads: Record<string, string | undefined>;
  publications: Publication[];
  contact: { office: string; email: string; phone: string; phoneHref: string; hours: string };
};

export const schoolDetails = data.schoolDetails as Record<string, SchoolDetails>;
