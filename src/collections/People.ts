import { slugField, type CollectionConfig } from "payload";
import { contentAccess } from "../cms/access";
import { imageField, orderField, sampleField } from "../cms/fields";

/** "Dr. Jane Doe (CHRP)" -> "jane-doe": titles are left out of profile URLs. */
export const personSlug = (name: string) =>
  name
    .replace(/^((Rt\.|Hon\.|HE\.|Dr\.|Prof\.|Assoc\.|Mr\.|Mrs\.|Ms\.|Eng\.)\s*)+/g, "")
    .replace(/\s*\(.*\)$/, "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const peopleUnits = [
  { label: "University Management", value: "management" },
  { label: "Quality Assurance", value: "quality-assurance" },
  { label: "Academic staff (a school)", value: "academic" },
  { label: "Governance (trustees, council)", value: "governance" },
  { label: "Student Guild", value: "guild" },
  { label: "Other staff", value: "other" },
];

// One record per person. Where they appear (management, council, guild, a school's staff, a dean) is set on those
// pages, so a person who sits on several bodies is edited once.
export const People: CollectionConfig = {
  slug: "people",
  labels: { singular: "Person", plural: "People" },
  admin: {
    group: "People",
    useAsTitle: "name",
    defaultColumns: ["name", "role", "unit", "school"],
    description:
      "One record per person. Where they appear is set elsewhere: Pages → Leadership & governance (management, council, guild, QA) and each school's Staff tab. The staff directory lists university management, QA and school staff.",
    listSearchableFields: ["name", "role", "department"],
  },
  access: contentAccess,
  defaultSort: "order",
  fields: [
    { name: "name", type: "text", required: true, admin: { description: "With title, e.g. Dr. Jane Doe" } },
    { name: "role", label: "Job title", type: "text", required: true },
    imageField("photo"),
    {
      type: "row",
      fields: [
        { name: "unit", type: "select", required: true, defaultValue: "other", options: peopleUnits, index: true },
        {
          name: "school",
          type: "relationship",
          relationTo: "schools",
          admin: { condition: (_, s) => s?.unit === "academic" },
        },
      ],
    },
    { name: "department", type: "text" },
    { name: "email", type: "email" },
    { name: "bio", type: "textarea" },
    slugField({ useAsSlug: "name", position: "sidebar", slugify: ({ valueToSlugify }) => personSlug(String(valueToSlugify ?? "")) }),
    orderField,
    sampleField,
  ],
};
