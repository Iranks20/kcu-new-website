// Virtual tour stops. Edited in the admin (Campus & Partners → Virtual tour); this file reads the snapshot in
// ./data/virtual-tour.json, which `npm run cms:pull` refreshes from the database before every build.

import data from "./data/virtual-tour.json";

export type TourStop = { slug: string; title: string; area: string; image: string; alt: string; text: string; facts: string[] };

export const tourStops = data.tourStops as TourStop[];
