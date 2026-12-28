import type { Payload } from "payload";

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
