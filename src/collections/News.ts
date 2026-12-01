import { slugField, type CollectionConfig } from "payload";
import { draftContentAccess } from "../cms/access";
import { imageField, needsReviewField } from "../cms/fields";

export const newsCategories = [
  "Academics",
  "Announcements",
  "Community",
  "Community Outreach",
  "Energy",
  "Events",
  "Graduation",
  "International",
  "Leadership",
  "Partnerships",
  "Research",
  "Student Financing",
  "Student Life",
] as const;

export const News: CollectionConfig = {
  slug: "news",
  labels: { singular: "News article", plural: "News" },
  admin: {
    group: "News & Events",
    useAsTitle: "title",
    defaultColumns: ["title", "category", "date", "_status"],
    listSearchableFields: ["title", "excerpt"],
  },
  access: draftContentAccess,
  versions: { drafts: true, maxPerDoc: 25 },
  defaultSort: "-date",
  fields: [
    { name: "title", type: "text", required: true },
    {
      name: "excerpt",
      type: "textarea",
      required: true,
      admin: { description: "One or two sentences shown on news cards and in search results." },
    },
    imageField("image", { admin: { description: "Main photo." } }),
    { name: "imageAlt", label: "Image alt text", type: "text", admin: { description: "Optional. Leave empty to use the alt text saved with the image in the media library." } },
    { name: "body", type: "richText", required: true },
    {
      name: "highlights",
      type: "array",
      labels: { singular: "Highlight", plural: "Highlights" },
      admin: { description: "Optional key facts shown beside the article, e.g. Date / Venue / Result.", initCollapsed: true },
      fields: [
        {
          type: "row",
          fields: [
            { name: "label", type: "text", required: true, admin: { width: "35%" } },
            { name: "value", type: "text", required: true },
          ],
        },
      ],
    },
    {
      name: "gallery",
      type: "array",
      labels: { singular: "Photo", plural: "Photos" },
      admin: { description: "Optional extra photos shown under the article.", initCollapsed: true },
      fields: [imageField("image", { required: true }), { name: "alt", label: "Image alt text", type: "text", admin: { description: "Optional. Leave empty to use the alt text saved with the image in the media library." } },],
    },
    // Sidebar
    {
      name: "date",
      type: "date",
      required: true,
      index: true,
      admin: { position: "sidebar", date: { pickerAppearance: "dayOnly", displayFormat: "d MMM yyyy" } },
    },
    {
      name: "category",
      type: "select",
      required: true,
      index: true,
      options: [...newsCategories],
      admin: { position: "sidebar" },
    },
    slugField({ position: "sidebar" }),
    {
      name: "externalUrl",
      label: "External link",
      type: "text",
      admin: { position: "sidebar", description: "Only if the full story is published on another website." },
    },
    needsReviewField,
  ],
};
