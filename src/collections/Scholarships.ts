import type { CollectionConfig } from "payload";
import { contentAccess } from "../cms/access";
import { needsReviewField, orderField, textList } from "../cms/fields";

export const Scholarships: CollectionConfig = {
  slug: "scholarships",
  labels: { singular: "Scholarship", plural: "Scholarships & funding" },
  admin: { group: "Admissions & Students", useAsTitle: "title", defaultColumns: ["title", "value", "deadline", "needsReview"] },
  access: contentAccess,
  defaultSort: "order",
  fields: [
    { name: "title", type: "text", required: true },
    {
      type: "row",
      fields: [
        { name: "value", type: "text", required: true, admin: { description: "e.g. Up to full tuition" } },
        { name: "audience", label: "Who it's for", type: "text", required: true },
      ],
    },
    textList("criteria", "Criteria"),
    { name: "deadline", type: "text", required: true, admin: { description: "Free text, e.g. 30 November each year" } },
    { name: "href", label: "Link", type: "text" },
    orderField,
    needsReviewField,
  ],
};
