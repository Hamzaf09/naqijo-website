import type { CollectionConfig } from "payload";
import { inboxStaff, isAdmin } from "../access/roles";

/**
 * Consultation / service requests sent from the website contact form. Created
 * only by `/api/contact` (server-side, validated and rate limited) — never
 * through the public REST API. Holds customer details, so only inbox roles
 * (admin, sales, support) can open it.
 */
export const ContactRequests: CollectionConfig = {
  slug: "contact-requests",
  labels: { singular: "Website request", plural: "Website requests" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "phone", "intent", "city", "state", "createdAt"],
    listSearchableFields: ["name", "phone", "email", "city", "notes"],
    group: "Requests",
    description: "Requests sent from the website contact form. Change the status as you follow up.",
  },
  access: { read: inboxStaff, create: inboxStaff, update: inboxStaff, delete: isAdmin },
  defaultSort: "-createdAt",
  fields: [
    {
      name: "state",
      label: "Status",
      type: "select",
      required: true,
      defaultValue: "new",
      index: true,
      options: [
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Done", value: "done" },
        { label: "Not relevant", value: "rejected" },
      ],
      admin: { position: "sidebar" },
    },
    {
      type: "row",
      fields: [
        { name: "name", type: "text", required: true, admin: { width: "50%" } },
        { name: "phone", type: "text", required: true, index: true, admin: { width: "50%" } },
      ],
    },
    { name: "email", type: "text" },
    {
      type: "row",
      fields: [
        {
          name: "intent",
          type: "select",
          required: true,
          options: [
            { label: "Purchase & install", value: "purchase" },
            { label: "Maintenance", value: "maintenance" },
            { label: "Consultation", value: "consultation" },
          ],
          admin: { width: "50%" },
        },
        {
          name: "propertyType",
          type: "select",
          options: [
            { label: "Villa", value: "villa" },
            { label: "Apartment", value: "apartment" },
            { label: "Commercial building", value: "commercial" },
            { label: "Restaurant", value: "restaurant" },
            { label: "Office", value: "office" },
          ],
          admin: { width: "50%" },
        },
      ],
    },
    { name: "city", type: "text" },
    { name: "notes", type: "textarea" },
    {
      name: "staffNotes",
      type: "textarea",
      admin: { description: "Internal — the customer never sees this." },
    },
    {
      name: "notification",
      type: "select",
      defaultValue: "not_configured",
      options: [
        { label: "E-mail sent", value: "sent" },
        { label: "E-mail failed", value: "failed" },
        { label: "E-mail not configured", value: "not_configured" },
      ],
      admin: { position: "sidebar", readOnly: true },
    },
    { name: "locale", type: "text", admin: { position: "sidebar", readOnly: true } },
  ],
};
