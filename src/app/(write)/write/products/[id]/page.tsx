import { notFound } from "next/navigation";
import type { Photo } from "@/components/staff/editor-kit";
import { contentToText } from "@/lib/article-blocks";
import { getWriter, SignIn } from "../../staff";
import { mainCategories } from "../data";
import { ProductEditor } from "../ProductEditor";

export const metadata = { title: "منتجات نقي الرابية" };
export const dynamic = "force-dynamic";

const photoOf = (m: unknown): Photo | null => {
  const media = m as { id?: number; url?: string | null } | null;
  return media && typeof media === "object" && media.url ? { id: Number(media.id), url: media.url } : null;
};
const idOf = (rel: unknown): number | null =>
  rel ? Number(typeof rel === "object" ? (rel as { id: number }).id : rel) : null;

export default async function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { payload, user, signedIn, canDelete } = await getWriter();
  if (!user) return <SignIn signedIn={signedIn} what="products" />;

  const id = Number((await params).id);
  if (!Number.isInteger(id)) notFound();
  const [doc, categories] = await Promise.all([
    payload.findByID({
      collection: "products", id, locale: "ar", draft: true, depth: 1, disableErrors: true, user, overrideAccess: false,
    }),
    mainCategories(payload),
  ]);
  if (!doc) notFound();

  return (
    <ProductEditor
      canDelete={Boolean(canDelete)}
      categories={categories}
      product={{
        id,
        name: doc.name ?? "",
        image: photoOf(doc.mainImage),
        gallery: (doc.gallery ?? []).map(photoOf).filter((p): p is Photo => p !== null),
        price: doc.pricing?.amount ? String(doc.pricing.amount) : "",
        currency: doc.pricing?.currency === "USD" ? "USD" : "JOD",
        startingFrom: doc.pricing?.startingFrom === true,
        category: idOf(doc.category),
        availability: doc.availability ?? "available",
        short: doc.shortDescription ?? "",
        details: contentToText(doc.fullDescription),
        published: doc._status === "published",
      }}
    />
  );
}
