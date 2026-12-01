// Gallery photos. Edited in the admin (Campus & Partners → Gallery); this file reads the snapshot in
// ./data/gallery.json, which `npm run cms:pull` refreshes from the database before every build.

import data from "./data/gallery.json";

export type GalleryImage = { title: string; description: string; image: string; album: string };

export const gallery = data.gallery as GalleryImage[];

export const galleryAlbums = Array.from(new Set(gallery.map((g) => g.album)));
