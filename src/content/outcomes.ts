// Graduate outcomes, recognition and press information. Edited in the admin (Pages → Outcomes & press, and Pages →
// About the University → Recognition / Facts); this file reads the snapshot in ./data/outcomes.json, which
// `npm run cms:pull` refreshes from the database before every build. Outcome percentages are placeholder estimates
// until the graduate tracer study is published; the page shows a note saying so.

import data from "./data/outcomes.json";

export const outcomeStats: { value: string; label: string }[] = data.outcomeStats;
export const outcomesNote: string = data.outcomesNote;

export const destinations: { school: string; roles: string[] }[] = data.destinations;

/** Bodies that charter, accredit or recognise KCU and its programmes. */
export const recognition: { name: string; text: string; short: string }[] = data.recognition;

export const pressContact: { name: string; role: string; image: string; email: string } = data.pressContact;

export const factSheet: { label: string; value: string }[] = data.factSheet;

export const brandAssets: { label: string; href: string }[] = data.brandAssets;

export const brandColours: { name: string; hex: string }[] = data.brandColours;
