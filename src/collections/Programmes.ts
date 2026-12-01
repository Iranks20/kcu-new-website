import { slugField, type CollectionConfig } from "payload";
import { contentAccess } from "../cms/access";
import { needsReviewField, textList } from "../cms/fields";

export const programmeLevels = [
  { label: "Undergraduate Degree", value: "degree" },
  { label: "Diploma", value: "diploma" },
  { label: "Higher Education Certificate", value: "hec" },
  { label: "Professional Certificate", value: "certificate" },
];

export const Programmes: CollectionConfig = {
  slug: "programmes",
  labels: { singular: "Programme", plural: "Programmes" },
  admin: {
    group: "Academics",
    useAsTitle: "title",
    defaultColumns: ["code", "title", "level", "school", "duration"],
    listSearchableFields: ["title", "code"],
  },
  access: contentAccess,
  defaultSort: "code",
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Basics",
          fields: [
            { name: "title", type: "text", required: true },
            {
              type: "row",
              fields: [
                { name: "code", type: "text", required: true, admin: { width: "20%", description: "From the fees structure, e.g. 08" } },
                { name: "level", type: "select", required: true, options: programmeLevels },
                { name: "duration", type: "text", required: true, admin: { description: "e.g. 4 Years, 2 Months" } },
              ],
            },
            { name: "school", type: "relationship", relationTo: "schools", required: true, index: true },
            { name: "overview", type: "textarea", required: true },
            {
              name: "modes",
              label: "Study modes",
              type: "text",
              hasMany: true,
              admin: { description: "Type a mode and press Enter, e.g. Day, Weekend, Blended." },
            },
            {
              name: "intakes",
              type: "text",
              hasMany: true,
              admin: { description: "Type an intake and press Enter, e.g. January, August." },
            },
          ],
        },
        {
          label: "Fees",
          fields: [
            {
              name: "fees",
              type: "group",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "local", label: "Local students", type: "text", required: true, admin: { description: "e.g. UGX 2,025,000" } },
                    { name: "international", label: "International students", type: "text", required: true, admin: { description: "e.g. $650" } },
                    {
                      name: "per",
                      label: "Charged per",
                      type: "select",
                      required: true,
                      defaultValue: "semester",
                      options: [
                        { label: "Semester", value: "semester" },
                        { label: "Whole course", value: "course" },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: "Careers & entry",
          fields: [
            {
              name: "careers",
              type: "text",
              hasMany: true,
              admin: { description: "Career paths. Type one and press Enter." },
            },
            textList("subjects", "Subject requirements", {
              admin: { description: "Requirements on top of the general entry requirements for this level (set in Admissions)." },
            }),
            {
              name: "registration",
              label: "Professional registration",
              type: "text",
              admin: { description: "Professional council graduates register with, if any." },
            },
          ],
        },
        {
          label: "Structure",
          fields: [
            {
              name: "structure",
              type: "array",
              labels: { singular: "Stage", plural: "Stages" },
              admin: { description: "Year-by-year outline of the programme." },
              fields: [
                { name: "stage", type: "text", required: true, admin: { description: "e.g. Year 1" } },
                { name: "text", type: "textarea", required: true },
              ],
            },
          ],
        },
      ],
    },
    slugField({ position: "sidebar" }),
    needsReviewField,
  ],
};
