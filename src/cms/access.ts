import type { Access, CollectionConfig, GlobalConfig } from "payload";

export const anyone: Access = () => true;
export const loggedIn: Access = ({ req: { user } }) => Boolean(user);
export const adminOnly: Access = ({ req: { user } }) => user?.role === "admin";

/** Visitors only see published documents; logged-in editors also see drafts. */
export const publishedOrLoggedIn: Access = ({ req: { user } }) => (user ? true : { _status: { equals: "published" } });

/** Public content that any logged-in editor can manage. */
export const contentAccess: CollectionConfig["access"] = {
  read: anyone,
  create: loggedIn,
  update: loggedIn,
  delete: loggedIn,
};

/** Like contentAccess, for collections with drafts. */
export const draftContentAccess: CollectionConfig["access"] = {
  ...contentAccess,
  read: publishedOrLoggedIn,
};

export const globalAccess: GlobalConfig["access"] = { read: anyone, update: loggedIn };
export const adminGlobalAccess: GlobalConfig["access"] = { read: anyone, update: adminOnly };
