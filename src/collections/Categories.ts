import type { CollectionConfig } from "payload";
import { canDelete, canWrite } from "../access/roles";
import { revalidateSite } from "../lib/payload/revalidate";
import { formatSlug } from "../lib/payload/format-slug";

/**
 * Product categories. A category with a `parent` set is a SUBCATEGORY, so the
 * whole Category → Subcategory hierarchy lives in one normalized collection.
 */
export const Categories: CollectionConfig = {
  slug: "categories",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "parent", "status", "order", "updatedAt"],
    group: "Catalog",
  },
  access: {
    read: ({ req }) => (req.user ? true : { status: { equals: "published" } }),
    create: canWrite,
    update: canWrite,
    delete: canDelete,
  },
  hooks: { ...revalidateSite },
  fields: [
    { name: "name", type: "text", localized: true, required: true },
    {
      name: "slug",
      type: "text",
      unique: true,
      index: true,
      hooks: { beforeValidate: [formatSlug("name")] },
      admin: {
        description: "Page address, e.g. central-filtration. Leave empty to generate it from the name.",
      },
    },
    {
      name: "description",
      type: "textarea",
      localized: true,
      admin: {
        description: "Introduction shown on the category page of categories added here.",
      },
    },
    {
      name: "parent",
      type: "relationship",
      relationTo: "categories",
      admin: {
        description: "Set a parent to make this a subcategory.",
        position: "sidebar",
      },
      filterOptions: ({ id }) => ({ id: { not_equals: id } }),
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: { position: "sidebar", description: "Lower numbers show first." },
    },
    {
      name: "status",
      type: "select",
      defaultValue: "published",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
      admin: { position: "sidebar" },
    },
  ],
};
