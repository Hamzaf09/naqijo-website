import type { CollectionConfig } from "payload";
import { publishedOrStaff } from "../access/authenticated";
import { canDelete, canWrite } from "../access/roles";
import { auditFields, auditStamp } from "../lib/payload/audit";
import { revalidateSite } from "../lib/payload/revalidate";
import { seoGroup, slugField } from "../lib/payload/fields";

/**
 * Articles written in the admin. `kind` decides where a published post appears:
 * the blog (/blog) or the water guides (/guides). A guide whose slug matches a
 * built-in guide from `src/content/guides.ts` replaces it on the site.
 */
export const Posts: CollectionConfig = {
  slug: "posts",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "kind", "author", "_status", "date", "updatedAt"],
    group: "Content",
    preview: (doc) =>
      typeof doc?.slug === "string"
        ? `/ar/${doc.kind === "guide" ? "guides" : "blog"}/${doc.slug}`
        : null,
  },
  access: {
    read: publishedOrStaff,
    create: canWrite,
    update: canWrite,
    delete: canDelete,
  },
  versions: { drafts: { autosave: false }, maxPerDoc: 20 },
  hooks: { beforeChange: [auditStamp], ...revalidateSite },
  fields: [
    {
      name: "kind",
      type: "select",
      required: true,
      defaultValue: "article",
      options: [
        { label: "Blog article", value: "article" },
        { label: "Water guide", value: "guide" },
      ],
      admin: { position: "sidebar", description: "Where it appears on the website." },
    },
    {
      name: "author",
      type: "select",
      required: true,
      defaultValue: "founder",
      options: [
        { label: "Company founder", value: "founder" },
        { label: "NaqiJo team", value: "team" },
      ],
      admin: { position: "sidebar" },
    },
    {
      name: "date",
      type: "date",
      // Separate from `publishedAt`, which moves every time an edit is published.
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: "sidebar",
        description: "Date shown to readers.",
        date: { pickerAppearance: "dayOnly" },
      },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "General",
          fields: [
            { name: "title", type: "text", localized: true, required: true },
            slugField("title"),
            { name: "excerpt", type: "textarea", localized: true },
            {
              name: "tags",
              type: "array",
              fields: [{ name: "tag", type: "text", localized: true, required: true }],
            },
          ],
        },
        {
          label: "Content",
          fields: [{ name: "content", type: "richText", localized: true }],
        },
        {
          label: "Images",
          fields: [
            { name: "coverImage", type: "upload", relationTo: "media" },
            { name: "gallery", type: "upload", relationTo: "media", hasMany: true },
          ],
        },
        { label: "SEO", fields: [seoGroup] },
      ],
    },
    ...auditFields,
  ],
};
