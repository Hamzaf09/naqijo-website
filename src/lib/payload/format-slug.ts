import type { FieldHook } from "payload";

/** Arabic → Latin, so Arabic titles produce a readable, shareable ASCII URL. */
const ARABIC: Record<string, string> = {
  ا: "a", أ: "a", إ: "i", آ: "aa", ٱ: "a", ب: "b", ت: "t", ث: "th", ج: "j", ح: "h",
  خ: "kh", د: "d", ذ: "th", ر: "r", ز: "z", س: "s", ش: "sh", ص: "s", ض: "d",
  ط: "t", ظ: "z", ع: "a", غ: "gh", ف: "f", ق: "q", ك: "k", ل: "l", م: "m",
  ن: "n", ه: "h", ة: "a", و: "w", ؤ: "o", ي: "y", ى: "a", ئ: "e", ء: "",
  "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
};

/** Normalize any string into a URL-safe slug (lowercase, hyphenated, ASCII). */
export const slugify = (val: string): string =>
  val
    .toString()
    .normalize("NFKC")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "") // tashkeel + tatweel
    .replace(/[\u0600-\u06FF]/g, (ch) => ARABIC[ch] ?? " ")
    .normalize("NFKD")
    .replace(/[\u0300-\u036F]/g, "")
    .replace(/&/g, "-and-")
    .replace(/[^\w\s-]/g, " ")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .toLowerCase();

const MAX_LENGTH = 80;

/**
 * Field hook that fills a slug from a fallback field (name / title) when the
 * admin leaves it blank, and normalizes whatever is typed. Generated slugs get
 * a numeric suffix when taken, so an editor never hits a "must be unique" error
 * for a value they did not type.
 */
export const formatSlug =
  (fallbackField: string): FieldHook =>
  async ({ data, value, originalDoc, collection, req }) => {
    if (typeof value === "string" && value.trim()) {
      const typed = slugify(value);
      if (typed) return typed;
    }
    // Partial updates must never silently change an existing URL.
    if (value === undefined && originalDoc?.slug) return originalDoc.slug;

    const source = data?.[fallbackField] ?? originalDoc?.[fallbackField];
    const generated = typeof source === "string" ? slugify(source) : "";
    const base =
      generated.slice(0, MAX_LENGTH).replace(/-+$/, "") || `item-${Date.now().toString(36)}`;
    if (!collection) return base;

    for (let n = 1; n <= 50; n++) {
      const candidate = n === 1 ? base : `${base}-${n}`;
      const { docs } = await req.payload.find({
        collection: collection.slug,
        where: { slug: { equals: candidate } },
        limit: 1,
        depth: 0,
        overrideAccess: true,
        req,
      });
      if (docs.length === 0 || docs[0].id === originalDoc?.id) return candidate;
    }
    return `${base}-${Date.now().toString(36)}`;
  };
