"use server";

import { revalidatePath } from "next/cache";
import { getWriter } from "../staff";
import { allProducts } from "./data";

/**
 * Moves a product one place up or down. The website lists products in the same
 * order. Positions are renumbered from the current list, so equal numbers left
 * by the full admin form sort themselves out. Returns an error text, or null.
 */
export async function moveProduct(id: number, step: -1 | 1): Promise<string | null> {
  const { payload, user } = await getWriter();
  if (!user) return "انتهى تسجيل الدخول. سجّل الدخول ثم جرّب مرة ثانية.";
  if (!Number.isInteger(id) || (step !== -1 && step !== 1)) return "لم يتغير الترتيب.";

  try {
    const docs = await allProducts(payload, user);
    const from = docs.findIndex((d) => d.id === id);
    const to = from + step;
    if (from < 0 || to < 0 || to >= docs.length) return null;
    [docs[from], docs[to]] = [docs[to], docs[from]];

    for (const [order, d] of docs.entries()) {
      if (d.order === order) continue;
      // A hidden product keeps its draft state; `draft` also skips required
      // fields, so an unfinished product can be moved too.
      const live = d._status === "published";
      await payload.update({
        collection: "products",
        id: d.id,
        data: { order, _status: live ? "published" : "draft" },
        draft: !live,
        depth: 0,
        user,
        overrideAccess: false,
      });
    }
  } catch (err) {
    console.error("[products] reorder failed.", err);
    return "لم يتغير الترتيب. تأكد من الإنترنت وجرّب مرة ثانية.";
  }
  revalidatePath("/write/products");
  return null;
}
