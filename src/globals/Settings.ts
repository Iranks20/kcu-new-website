import type { ArrayField, GlobalConfig } from "payload";
import { adminGlobalAccess } from "../cms/access";
import { imageField, linkList } from "../cms/fields";

export const SiteSettings: GlobalConfig = {
  slug: "site-settings",
  label: "Site settings",
  admin: { group: "Settings", description: "University name, contact details and links used across the whole site. Admins only." },
  access: adminGlobalAccess,
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "General",
          fields: [
            {
              type: "row",
              fields: [
                { name: "name", type: "text", required: true },
                { name: "shortName", type: "text", required: true, admin: { width: "20%" } },
                { name: "motto", type: "text", required: true },
              ],
            },
            { name: "url", label: "Website address", type: "text", required: true },
            { name: "description", type: "textarea", required: true, admin: { description: "Default description for search engines." } },
            {
              type: "row",
              fields: [
                { name: "applyUrl", label: "Online application link", type: "text", required: true },
                { name: "chatUrl", label: "Live chat link", type: "text" },
              ],
            },
            { name: "policiesUrl", label: "University policies folder", type: "text" },
            {
              name: "currentIntake",
              type: "group",
              admin: { description: "The intake promoted in the header and on the homepage." },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "name", type: "text", required: true },
                    { name: "status", type: "text", required: true, admin: { description: "e.g. Applications open" } },
                  ],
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
                {
                  type: "row",
                  fields: [
                    { name: "phone", type: "text", required: true },
                    { name: "phone2", label: "Second phone", type: "text" },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    { name: "email", type: "email", required: true },
                    { name: "email2", label: "Second email", type: "email" },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    { name: "admissionsEmail", type: "email" },
                    { name: "careersEmail", type: "email" },
                    { name: "alumniEmail", type: "email" },
                  ],
                },
                { name: "address", type: "text", required: true },
                { name: "mapUrl", label: "Map link", type: "text" },
                { name: "hours", label: "Office hours", type: "text" },
              ],
            },
            {
              name: "whatsapp",
              type: "group",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "number", type: "text", admin: { description: "Digits only with country code, e.g. 256200911450" } },
                    { name: "display", type: "text", admin: { description: "As shown, e.g. +256 200 911 450" } },
                  ],
                },
                { name: "message", label: "Pre-filled message", type: "text" },
              ],
            },
          ],
        },
        {
          label: "Social & portals",
          fields: [
            {
              name: "social",
              type: "group",
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "x", label: "X (Twitter)", type: "text" },
                    { name: "facebook", type: "text" },
                  ],
                },
                {
                  type: "row",
                  fields: [
                    { name: "linkedin", label: "LinkedIn", type: "text" },
                    { name: "youtube", label: "YouTube", type: "text" },
                  ],
                },
              ],
            },
            linkList("portals", "Portals"),
          ],
        },
      ],
    },
  ],
};

const columns: ArrayField = {
  name: "columns",
  type: "array",
  labels: { singular: "Column", plural: "Columns" },
  fields: [{ name: "title", type: "text", required: true }, linkList("links", "Links")],
};

export const Navigation: GlobalConfig = {
  slug: "navigation",
  label: "Menus",
  admin: { group: "Settings", description: "Header mega-menus, audience shortcuts and footer links. Admins only." },
  access: adminGlobalAccess,
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Main menu",
          fields: [
            {
              name: "mainNav",
              label: "Main menu",
              type: "array",
              labels: { singular: "Menu", plural: "Menus" },
              admin: { initCollapsed: true },
              fields: [
                {
                  type: "row",
                  fields: [
                    { name: "label", type: "text", required: true },
                    { name: "href", label: "Link", type: "text", required: true },
                  ],
                },
                { name: "intro", type: "textarea" },
                columns,
                {
                  name: "feature",
                  label: "Featured card",
                  type: "group",
                  fields: [
                    { name: "title", type: "text" },
                    { name: "text", type: "textarea" },
                    { name: "href", label: "Link", type: "text" },
                    imageField("image"),
                  ],
                },
              ],
            },
          ],
        },
        { label: "Audience shortcuts", fields: [linkList("audienceLinks", "Audience shortcuts")] },
        {
          label: "Footer",
          fields: [
            {
              name: "footerNav",
              label: "Footer columns",
              type: "array",
              labels: { singular: "Column", plural: "Columns" },
              fields: [{ name: "title", type: "text", required: true }, linkList("links", "Links")],
            },
          ],
        },
      ],
    },
  ],
};
