import { slugField, type CollectionConfig } from "payload";
import { contentAccess } from "../cms/access";
import { imageField, needsReviewField, orderField } from "../cms/fields";

export const Gallery: CollectionConfig = {
  slug: "gallery",
  labels: { singular: "Gallery photo", plural: "Gallery" },
  admin: { group: "Campus & Partners", useAsTitle: "title", defaultColumns: ["title", "album", "image"] },
  access: contentAccess,
  defaultSort: "order",
  fields: [
    imageField("image", { required: true }),
    { name: "title", type: "text", required: true },
    { name: "description", type: "textarea" },
    {
      name: "album",
      type: "text",
      required: true,
      index: true,
      admin: { description: "Photos with the same album name are grouped together, e.g. Graduation, Library, Outreach." },
    },
    orderField,
  ],
};

export const Partners: CollectionConfig = {
  slug: "partners",
  labels: { singular: "Partner", plural: "Partners" },
  admin: { group: "Campus & Partners", useAsTitle: "name", defaultColumns: ["name", "country", "logo"] },
  access: contentAccess,
  defaultSort: "order",
  fields: [
    { name: "name", type: "text", required: true },
    { name: "country", type: "text", required: true },
    imageField("logo", { required: true }),
    {
      name: "dark",
      label: "White logo",
      type: "checkbox",
      defaultValue: false,
      admin: { description: "Tick if the logo is white on a transparent background, so the site darkens it on light backgrounds." },
    },
    { name: "website", type: "text" },
    orderField,
  ],
};

export const TourStops: CollectionConfig = {
  slug: "tour-stops",
  labels: { singular: "Tour stop", plural: "Virtual tour" },
  admin: { group: "Campus & Partners", useAsTitle: "title", defaultColumns: ["title", "area", "order"] },
  access: contentAccess,
  defaultSort: "order",
  fields: [
    { name: "title", type: "text", required: true },
    { name: "area", type: "text", required: true, admin: { description: "e.g. Arrival, Campus, Learning" } },
    imageField("image", { required: true }),
    { name: "alt", label: "Image alt text", type: "text", admin: { description: "Optional. Leave empty to use the alt text saved with the image in the media library." } },
    { name: "text", type: "textarea", required: true },
    { name: "facts", type: "text", hasMany: true, admin: { description: "Short facts. Type one and press Enter." } },
    slugField({ position: "sidebar" }),
    orderField,
    needsReviewField,
  ],
};
