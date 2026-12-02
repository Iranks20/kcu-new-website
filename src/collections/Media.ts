import type { CollectionConfig } from "payload";

export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Media" },
  access: {
    read: () => true,
    create: ({ req: { user } }) => Boolean(user),
    update: ({ req: { user } }) => Boolean(user),
    delete: ({ req: { user } }) => Boolean(user),
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
      admin: { description: "Describe the image for people using screen readers, e.g. “Graduates throwing caps outside the main hall”." },
    },
    { name: "caption", type: "text" },
    {
      name: "sourcePath",
      label: "Original file",
      type: "text",
      admin: {
        readOnly: true,
        position: "sidebar",
        description: "Imported from the website's /public folder. The site keeps serving that copy until a new file is uploaded here.",
      },
    },
  ],
  hooks: {
    beforeChange: [
      // A new file replaces the imported one, so the site should stop using the old static copy.
      ({ data, operation, originalDoc }) => {
        if (operation === "update" && data.filename && originalDoc?.filename && data.filename !== originalDoc.filename) data.sourcePath = null;
        return data;
      },
    ],
  },
  upload: {
    // Where uploads are saved when S3 storage is not configured (see src/payload.config.ts).
    staticDir: process.env.MEDIA_DIR || "media",
    mimeTypes: ["image/*", "application/pdf", "video/mp4", "video/webm"],
    focalPoint: true,
    imageSizes: [
      { name: "thumbnail", width: 400 },
      { name: "card", width: 800 },
      { name: "hero", width: 1920 },
    ],
  },
};
