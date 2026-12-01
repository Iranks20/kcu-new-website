// Partners. Edited in the admin (Campus & Partners → Partners); this file reads the snapshot in ./data/partners.json,
// which `npm run cms:pull` refreshes from the database before every build.

import data from "./data/partners.json";

/** `dark`: the logo file is white-on-transparent, so it is inverted on light backgrounds. */
export type Partner = { name: string; country: string; logo: string; dark?: boolean };

export const partners = data.partners as Partner[];
