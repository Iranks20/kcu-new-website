// Reusable field definitions for the Payload collections and globals.
import type { ArrayField, CheckboxField, Field, NumberField, UploadField } from "payload";

/** Internal flag for drafted or unconfirmed content. Not shown on the site. */
export const needsReviewField: CheckboxField = {
  name: "needsReview",
  label: "Needs confirming",
  type: "checkbox",
  defaultValue: false,
  admin: {
    position: "sidebar",
    description: "Ticked for placeholder content drafted for the presentation. Untick once the responsible office has confirmed it.",
  },
};

/** Fictional person or entry. The site shows an "Illustrative" label while this is ticked. */
export const sampleField: CheckboxField = {
  name: "sample",
  label: "Illustrative (fictional)",
  type: "checkbox",
  defaultValue: false,
  admin: {
    position: "sidebar",
    description: "Ticked for fictional sample entries. The site labels them “Illustrative”. Replace with a real, consented entry before launch.",
  },
};

export const orderField: NumberField = {
  name: "order",
  type: "number",
  defaultValue: 0,
  admin: { position: "sidebar", description: "Lower numbers are listed first." },
};

export const imageField = (name = "image", opts: Partial<UploadField> = {}): UploadField =>
  ({ name, type: "upload", relationTo: "media", ...opts }) as UploadField;

/** A list of short sentences, e.g. requirements or criteria. */
export const textList = (name: string, label: string, opts: Partial<ArrayField> = {}): ArrayField =>
  ({
    name,
    label,
    type: "array",
    labels: { singular: "Item", plural: "Items" },
    fields: [{ name: "text", type: "text", required: true }],
    ...opts,
  }) as ArrayField;

/** A list of { title, text } cards, the most common shape on the site. */
export const cardList = (name: string, label: string, extra: Field[] = [], opts: Partial<ArrayField> = {}): ArrayField =>
  ({
    name,
    label,
    type: "array",
    labels: { singular: "Card", plural: "Cards" },
    admin: { initCollapsed: true },
    fields: [
      { name: "title", type: "text", required: true },
      { name: "text", type: "textarea" },
      ...extra,
    ],
    ...opts,
  }) as ArrayField;

export const linkFields: Field[] = [
  {
    type: "row",
    fields: [
      { name: "label", type: "text", required: true },
      { name: "href", label: "Link", type: "text", required: true, admin: { description: "A site path like /admissions or a full https:// address." } },
    ],
  },
];

export const linkList = (name: string, label: string): ArrayField => ({
  name,
  label,
  type: "array",
  labels: { singular: "Link", plural: "Links" },
  fields: linkFields,
});

export const faqList = (name: string, label: string): ArrayField => ({
  name,
  label,
  type: "array",
  labels: { singular: "Question", plural: "Questions" },
  admin: { initCollapsed: true },
  fields: [
    { name: "q", label: "Question", type: "text", required: true },
    { name: "a", label: "Answer", type: "textarea", required: true },
  ],
});

/** A big number with a caption, e.g. "4,000+" / "Graduates". */
export const statList = (name: string, label: string): ArrayField => ({
  name,
  label,
  type: "array",
  labels: { singular: "Stat", plural: "Stats" },
  fields: [
    {
      type: "row",
      fields: [
        { name: "value", type: "text", required: true, admin: { width: "30%" } },
        { name: "label", type: "text", required: true },
      ],
    },
  ],
});

/** Person picked from the People collection, with the role they hold in this context. */
export const personRoleList = (name: string, label: string): ArrayField => ({
  name,
  label,
  type: "array",
  labels: { singular: "Member", plural: "Members" },
  admin: { description: "Drag to reorder. The role shown here can differ from the person's main job title." },
  fields: [
    {
      type: "row",
      fields: [
        { name: "person", type: "relationship", relationTo: "people", required: true },
        { name: "role", type: "text", required: true },
      ],
    },
  ],
});
