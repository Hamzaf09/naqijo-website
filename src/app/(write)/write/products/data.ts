import type { Payload, TypedUser } from "payload";
import { PRODUCT_SORT } from "@/data/products";

/** Main categories, in site order. */
export async function mainCategories(payload: Payload) {
  const { docs } = await payload.find({
    collection: "categories",
    locale: "ar",
    where: { parent: { exists: false } },
    sort: "order",
    limit: 100,
    depth: 0,
  });
  return docs.map((c) => ({ id: Number(c.id), name: c.name || String(c.slug) }));
}

/** Every product, hidden ones included, in website order (see PRODUCT_SORT). */
export async function allProducts(payload: Payload, user: TypedUser, depth = 0) {
  const { docs } = await payload.find({
    collection: "products",
    locale: "ar",
    draft: true,
    sort: PRODUCT_SORT,
    limit: 500,
    depth,
    user,
    overrideAccess: false,
  });
  return docs;
}
