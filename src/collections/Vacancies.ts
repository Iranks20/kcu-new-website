import { slugField, type CollectionConfig } from "payload";
import { draftContentAccess } from "../cms/access";
import { textList } from "../cms/fields";

export const Vacancies: CollectionConfig = {
  slug: "vacancies",
  labels: { singular: "Vacancy", plural: "Vacancies" },
  admin: {
    group: "Careers",
    useAsTitle: "title",
    defaultColumns: ["title", "department", "deadline", "_status"],
    description: "Job adverts on the Careers page. Adverts close automatically after their deadline.",
  },
  access: draftContentAccess,
  versions: { drafts: true, maxPerDoc: 10 },
  defaultSort: "deadline",
  fields: [
    { name: "title", type: "text", required: true },
    { name: "department", type: "text", required: true, admin: { description: "e.g. School of Medicine, Health & Life Sciences" } },
    { name: "summary", type: "textarea", required: true },
    textList("requirements", "Requirements"),
    { name: "pdf", label: "Full advert (PDF)", type: "upload", relationTo: "media" },
    // Sidebar
    {
      name: "deadline",
      type: "date",
      required: true,
      admin: { position: "sidebar", date: { pickerAppearance: "dayAndTime", displayFormat: "d MMM yyyy, h:mm a" } },
    },
    {
      name: "type",
      type: "select",
      required: true,
      defaultValue: "Full-time",
      options: ["Full-time", "Part-time", "Contract", "Internship"],
      admin: { position: "sidebar" },
    },
    { name: "location", type: "text", required: true, defaultValue: "KCU Main Campus - Bunga", admin: { position: "sidebar" } },
    slugField({ position: "sidebar" }),
  ],
};
