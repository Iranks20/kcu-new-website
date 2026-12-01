import { slugField, type CollectionConfig } from "payload";
import { contentAccess } from "../cms/access";
import { imageField, needsReviewField, orderField, textList } from "../cms/fields";

export const Schools: CollectionConfig = {
  slug: "schools",
  labels: { singular: "School", plural: "Schools" },
  admin: { group: "Academics", useAsTitle: "name", defaultColumns: ["name", "founded", "order"] },
  access: contentAccess,
  defaultSort: "order",
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Overview",
          fields: [
            { name: "name", type: "text", required: true, admin: { description: "Full name, e.g. School of Law & Management Sciences" } },
            {
              type: "row",
              fields: [
                { name: "shortName", type: "text", required: true, admin: { description: "e.g. Law & Management Sciences" } },
                { name: "founded", type: "text", admin: { width: "25%" } },
              ],
            },
            { name: "tagline", type: "text", required: true },
            { name: "description", type: "richText", required: true },
            imageField("image", { required: true }),
            textList("highlights", "Highlights"),
          ],
        },
        {
          label: "Departments",
          fields: [
            {
              name: "departments",
              type: "array",
              labels: { singular: "Department", plural: "Departments" },
              fields: [
                { name: "name", type: "text", required: true },
                { name: "text", type: "textarea" },
                {
                  name: "head",
                  label: "Head of department",
                  type: "relationship",
                  relationTo: "people",
                  admin: { description: "Optional. Shown on the department card." },
                },
              ],
            },
          ],
        },
        {
          label: "Staff",
          fields: [
            {
              name: "staff",
              type: "array",
              labels: { singular: "Staff member", plural: "Staff" },
              admin: { description: "Shown on the school page and in the staff directory, in this order." },
              fields: [
                {
                  name: "person",
                  type: "relationship",
                  relationTo: "people",
                  admin: { description: "Leave empty while the post is unconfirmed; the site then lists the role without a name." },
                },
                {
                  type: "row",
                  fields: [
                    { name: "role", type: "text", required: true },
                    { name: "department", type: "text" },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Dean",
          fields: [
            {
              name: "dean",
              type: "group",
              fields: [
                {
                  name: "person",
                  type: "relationship",
                  relationTo: "people",
                  admin: { description: "Leave empty if the dean's name is not confirmed yet." },
                },
                { name: "title", type: "text", required: true, admin: { description: "e.g. Dean, School of Law & Management Sciences" } },
                { name: "message", label: "Welcome message", type: "richText" },
                {
                  name: "messageIsDraft",
                  label: "Message is a draft",
                  type: "checkbox",
                  defaultValue: true,
                  admin: { description: "Untick once the dean has approved the welcome message." },
                },
              ],
            },
          ],
        },
        {
          label: "Contact",
          fields: [
            {
              name: "contact",
              type: "group",
              fields: [
                { name: "office", type: "text" },
                {
                  type: "row",
                  fields: [
                    { name: "email", type: "email" },
                    { name: "phone", type: "text" },
                  ],
                },
                { name: "hours", type: "text" },
              ],
            },
          ],
        },
        {
          label: "Programmes",
          fields: [
            {
              name: "programmes",
              type: "join",
              collection: "programmes",
              on: "school",
              admin: { description: "Programmes are edited in Academics → Programmes and linked to a school there." },
            },
          ],
        },
      ],
    },
    slugField({ useAsSlug: "name", position: "sidebar" }),
    orderField,
    needsReviewField,
  ],
};
