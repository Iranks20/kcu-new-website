import { slugField, type CollectionConfig } from "payload";
import { draftContentAccess } from "../cms/access";
import { imageField, sampleField } from "../cms/fields";

export const Stories: CollectionConfig = {
  slug: "stories",
  labels: { singular: "Student story", plural: "Student stories" },
  admin: { group: "Admissions & Students", useAsTitle: "name", defaultColumns: ["name", "programme", "stage", "sample", "_status"] },
  access: draftContentAccess,
  versions: { drafts: true, maxPerDoc: 25 },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Profile",
          fields: [
            { name: "name", label: "Student name", type: "text", required: true },
            {
              type: "row",
              fields: [
                { name: "programme", type: "relationship", relationTo: "programmes", required: true },
                { name: "stage", type: "text", required: true, admin: { description: "e.g. Year 4, MBChB" } },
                { name: "from", label: "Home town", type: "text", required: true, admin: { description: "e.g. Gulu, Uganda" } },
              ],
            },
            { name: "quote", type: "textarea", required: true },
            { name: "summary", type: "textarea", required: true },
            imageField("image", { required: true, admin: { description: "Photo of the setting, or of the student with their consent." } }),
            { name: "imageAlt", label: "Image alt text", type: "text", admin: { description: "Optional. Leave empty to use the alt text saved with the image in the media library." } },
          ],
        },
        {
          label: "A day in the life",
          fields: [
            {
              name: "day",
              label: "Timeline",
              type: "array",
              labels: { singular: "Moment", plural: "Moments" },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "time", type: "text", required: true, admin: { width: "20%" } },
                    { name: "text", type: "text", required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Story",
          fields: [
            {
              name: "body",
              label: "Sections",
              type: "array",
              labels: { singular: "Section", plural: "Sections" },
              fields: [
                { name: "heading", type: "text", required: true },
                { name: "text", type: "textarea", required: true },
              ],
            },
          ],
        },
      ],
    },
    slugField({ useAsSlug: "name", position: "sidebar" }),
    sampleField,
  ],
};
