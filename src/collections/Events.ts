import { slugField, type CollectionConfig } from "payload";
import { draftContentAccess } from "../cms/access";
import { imageField, needsReviewField } from "../cms/fields";

export const Events: CollectionConfig = {
  slug: "events",
  labels: { singular: "Event", plural: "Events" },
  admin: {
    group: "News & Events",
    useAsTitle: "title",
    defaultColumns: ["title", "category", "date", "location", "_status"],
  },
  access: draftContentAccess,
  versions: { drafts: true, maxPerDoc: 25 },
  defaultSort: "date",
  fields: [
    { name: "title", type: "text", required: true },
    { name: "summary", type: "textarea", required: true, admin: { description: "One sentence shown on event cards." } },
    { name: "description", type: "richText", required: true },
    imageField("image", { required: true }),
    // Sidebar
    {
      name: "date",
      type: "date",
      required: true,
      index: true,
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } },
    },
    { name: "time", type: "text", required: true, admin: { position: "sidebar", description: "e.g. 9:00 AM – 3:00 PM" } },
    { name: "location", type: "text", required: true, admin: { position: "sidebar" } },
    {
      name: "category",
      type: "select",
      required: true,
      options: ["Admissions", "Academic", "Public Lecture", "Student Life", "Ceremony"],
      admin: { position: "sidebar" },
    },
    slugField({ position: "sidebar" }),
    needsReviewField,
  ],
};
