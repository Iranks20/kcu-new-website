// The current admissions campaign: dates, featured programmes and the official flyers. Edited in the admin (Pages →
// Intake campaign); this file reads the snapshot in ./data/intake.json, which `npm run cms:pull` refreshes from the
// database before every build.

import data from "./data/intake.json";
import { getProgramme } from "./programmes";
import { intakes } from "./university";

export const campaign = {
  name: data.campaign.name,
  /** ISO dates, used for the countdown and the announcement bar. Empty until Admissions confirms them in the admin. */
  closes: data.campaign.closes || "",
  starts: data.campaign.starts || "",
  intake: intakes[0],
};

export const featuredProgrammes = data.featured.flatMap((f) => {
  const programme = getProgramme(f.slug);
  return programme ? [{ ...f, programme }] : [];
});

/** The campaign flyers, for staff, students and partners to share on social media and WhatsApp. */
export const flyers: { title: string; file: string }[] = data.flyers;
