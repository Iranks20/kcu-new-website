// Site-wide settings: name, contact details, social links and portals. Edited in the admin (Settings → Site
// settings); this file reads the snapshot in ./data/site.json, which `npm run cms:pull` refreshes from the
// database before every build.

import data from "./data/site.json";

export const site = data.site;

export const portals: { label: string; href: string }[] = data.portals;

/** A wa.me link that opens a WhatsApp chat with the University, optionally with a pre-filled message. */
export function whatsappLink(message: string = site.whatsapp.message) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
