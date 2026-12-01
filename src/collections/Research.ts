import type { CollectionConfig } from "payload";
import { contentAccess } from "../cms/access";
import { needsReviewField, orderField, sampleField } from "../cms/fields";

export const Publications: CollectionConfig = {
  slug: "publications",
  labels: { singular: "Publication", plural: "Publications" },
  admin: { group: "Academics", useAsTitle: "title", defaultColumns: ["title", "type", "year", "school", "sample"] },
  access: contentAccess,
  defaultSort: "-year",
  fields: [
    { name: "title", type: "text", required: true },
    { name: "venue", type: "text", required: true, admin: { description: "Journal, conference or event." } },
    {
      type: "row",
      fields: [
        { name: "year", type: "text", required: true, admin: { width: "20%" } },
        {
          name: "type",
          type: "select",
          required: true,
          options: ["Journal article", "Conference paper", "Conference presentation", "Innovation", "Report", "Book chapter"],
        },
      ],
    },
    { name: "school", type: "relationship", relationTo: "schools", required: true, index: true },
    { name: "href", label: "Link", type: "text", admin: { description: "A KCU news story (/news/...) or an external link backing the entry." } },
    orderField,
    sampleField,
  ],
};

export const ResearchCentres: CollectionConfig = {
  slug: "research-centres",
  labels: { singular: "Research centre", plural: "Research centres" },
  admin: { group: "Academics", useAsTitle: "name", defaultColumns: ["name", "school"] },
  access: contentAccess,
  defaultSort: "order",
  fields: [
    { name: "name", type: "text", required: true },
    { name: "school", type: "relationship", relationTo: "schools", required: true },
    { name: "focus", type: "textarea", required: true },
    { name: "themes", type: "text", hasMany: true },
    orderField,
    needsReviewField,
  ],
};

export const ResearchProjects: CollectionConfig = {
  slug: "research-projects",
  labels: { singular: "Research project", plural: "Research projects" },
  admin: { group: "Academics", useAsTitle: "title", defaultColumns: ["title", "school", "status"] },
  access: contentAccess,
  defaultSort: "order",
  fields: [
    { name: "title", type: "text", required: true },
    { name: "text", type: "textarea", required: true },
    {
      type: "row",
      fields: [
        { name: "school", type: "relationship", relationTo: "schools", required: true },
        { name: "status", type: "select", required: true, options: ["Ongoing", "Recognised", "Completed"] },
      ],
    },
    { name: "news", label: "News story", type: "relationship", relationTo: "news", admin: { description: "The KCU news story that backs this project." } },
    orderField,
  ],
};
