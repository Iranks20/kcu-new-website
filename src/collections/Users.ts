import type { Access, CollectionConfig, FieldAccess } from "payload";

export type Role = "admin" | "editor";

export const isAdmin: Access = ({ req: { user } }) => user?.role === "admin";
const isAdminField: FieldAccess = ({ req: { user } }) => user?.role === "admin";

// Admins manage everything, including accounts. Editors manage content and their own account.
// Collections added later decide what editors may change.
export const Users: CollectionConfig = {
  slug: "users",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role"],
    group: "Settings",
  },
  auth: true,
  access: {
    read: ({ req: { user } }) => (user?.role === "admin" ? true : { id: { equals: user?.id } }),
    create: isAdmin,
    update: ({ req: { user } }) => (user?.role === "admin" ? true : { id: { equals: user?.id } }),
    delete: isAdmin,
  },
  fields: [
    { name: "name", type: "text", required: true },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
      ],
      // Only admins can change roles. The first account created is always an admin (see the hook).
      access: { create: isAdminField, update: isAdminField },
      saveToJWT: true,
    },
  ],
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation === "create") {
          const { totalDocs } = await req.payload.count({ collection: "users", req });
          if (totalDocs === 0) data.role = "admin";
        }
        return data;
      },
    ],
  },
};
