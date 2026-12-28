import { z } from "zod";

export const INTENTS = ["purchase", "maintenance", "consultation"] as const;
export const PROPERTY_TYPES = ["villa", "apartment", "commercial", "restaurant", "office"] as const;

const optionalText = (max: number) => z.string().trim().max(max).optional();

/** Shape accepted by POST /api/contact. Limits keep junk out of the database. */
export const contactRequestSchema = z.object({
  intent: z.enum(INTENTS),
  propertyType: z.enum(PROPERTY_TYPES).optional().or(z.literal("")),
  city: optionalText(120),
  notes: optionalText(3000),
  name: z.string().trim().min(2).max(120),
  // Digits (Latin or Arabic) with the usual separators; at least 6 digits.
  phone: z
    .string()
    .trim()
    .max(30)
    .regex(/^[+\d٠-٩\s().-]+$/)
    .refine((v) => (v.match(/[\d٠-٩]/g) ?? []).length >= 6),
  email: z.string().trim().max(200).email().optional().or(z.literal("")),
  locale: z.enum(["ar", "en"]).default("ar"),
  /** Honeypot: hidden from people, filled by bots. */
  website: z.string().max(200).optional(),
});

export type ContactRequestInput = z.infer<typeof contactRequestSchema>;
