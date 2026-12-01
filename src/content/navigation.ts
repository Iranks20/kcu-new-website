// Header and footer menus. Edited in the admin (Settings → Menus); this file reads the snapshot in
// ./data/navigation.json, which `npm run cms:pull` refreshes from the database before every build.

import data from "./data/navigation.json";

export type NavLink = { label: string; href: string };
export type NavItem = {
  label: string;
  href: string;
  intro: string;
  columns: { title: string; links: NavLink[] }[];
  feature?: { title: string; text: string; href: string; image: string };
};

/** Audience shortcuts in the top bar and mobile menu. Each link lives in one place in the main menus below. */
export const audienceLinks = data.audienceLinks as NavLink[];

export const mainNav = data.mainNav as NavItem[];

export const footerNav = data.footerNav as { title: string; links: NavLink[] }[];
