// Proof points, "Stories of excellence" and research pillars for the homepage. Edited in the admin (Pages →
// Homepage); this file reads the snapshot in ./data/proof.json, which `npm run cms:pull` refreshes from the
// database before every build. Every claim should come from KCU's charter or a published KCU news story.

import data from "./data/proof.json";

export type ProofPoint = { big: string; line: string; source: string; href?: string };

export const proofPoints = data.proofPoints as ProofPoint[];

/** News stories shown under "Stories of excellence", in order. */
export const excellenceSlugs: string[] = data.excellenceSlugs;

/** The three research pillars on the homepage. */
export const researchPillars = data.researchPillars as { title: string; text: string; image: string; href: string }[];
