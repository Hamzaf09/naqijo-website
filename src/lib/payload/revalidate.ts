import { revalidatePath } from "next/cache";

/**
 * Push admin edits to the public site right away instead of waiting for ISR.
 *
 * Every public page sits under the `[locale]` layout, and shared data (footer,
 * categories, featured items) appears on most of them, so one edit refreshes
 * the whole tree. The ROUTE PATTERN is required here: `/ar` + "layout" does not
 * match statically generated children of `/[locale]`.
 */
const refresh = () => {
  try {
    revalidatePath("/[locale]", "layout");
    revalidatePath("/sitemap.xml");
  } catch {
    // Not running inside a Next.js request (CLI / seed) — nothing to revalidate.
  }
};

const hook = <T>({ doc }: { doc: T }): T => {
  refresh();
  return doc;
};

export const revalidateSite = { afterChange: [hook], afterDelete: [hook] };
