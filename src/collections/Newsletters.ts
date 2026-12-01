import type { CollectionConfig } from "payload";
import { contentAccess } from "../cms/access";

export const Newsletters: CollectionConfig = {
  slug: "newsletters",
  labels: { singular: "Newsletter", plural: "Newsletters" },
  admin: { group: "News & Events", useAsTitle: "title", defaultColumns: ["title", "date"] },
  access: contentAccess,
  defaultSort: "-date",
  fields: [
    { name: "title", type: "text", required: true, admin: { description: "e.g. September 2026 Journal · Issue 08" } },
    { name: "file", label: "PDF", type: "upload", relationTo: "media", required: true },
    {
      name: "date",
      type: "date",
      required: true,
      admin: { date: { pickerAppearance: "monthOnly", displayFormat: "MMMM yyyy" } },
    },
  ],
};
