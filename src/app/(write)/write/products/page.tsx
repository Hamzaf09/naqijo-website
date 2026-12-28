import Link from "next/link";
import { Plus } from "lucide-react";
import { mapMedia } from "@/lib/payload/map";
import { getWriter, SignIn } from "../staff";
import { allProducts } from "./data";
import { RowActions } from "./RowActions";

export const metadata = { title: "منتجات نقي الرابية" };
export const dynamic = "force-dynamic";

/** Every product with its price; tapping one opens it for editing. */
export default async function ProductsPage() {
  const { payload, user, signedIn } = await getWriter();
  if (!user) return <SignIn signedIn={signedIn} what="products" />;

  const docs = await allProducts(payload, user, 1);

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-navy">المنتجات</h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- the admin is a separate root layout */}
        <a href="/admin" className="py-2 font-medium text-naqi-blue">لوحة الإدارة</a>
      </div>

      <Link
        href="/write/products/new"
        className="mt-7 flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-naqi-blue px-6 text-xl font-bold text-white hover:bg-blue-deep"
      >
        <Plus className="size-6" aria-hidden />
        أضف منتجاً جديداً
      </Link>
      <p className="mt-6 text-lg text-fg-muted">اضغط على المنتج لتغيير السعر أو الصورة. ترتيب المنتجات هنا هو نفسه في الموقع.</p>

      <ul className="mt-4 space-y-3">
        {docs.map((d, i) => {
          const image = mapMedia(d.mainImage);
          const live = d._status === "published";
          const amount = d.pricing?.amount;
          return (
            <li key={d.id} className="rounded-2xl border border-border bg-surface p-3">
              <Link
                href={`/write/products/${d.id}`}
                className="flex items-center gap-4 hover:text-naqi-blue"
              >
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element -- small staff-only thumbnail
                  <img src={image.src} alt="" loading="lazy" className="size-20 shrink-0 rounded-xl object-contain" />
                ) : (
                  <span className="size-20 shrink-0 rounded-xl bg-bg-blue" />
                )}
                <span className="min-w-0 flex-1">
                  <span className="line-clamp-2 text-lg font-bold leading-snug">{d.name || "بدون اسم"}</span>
                  <span className="mt-1.5 flex flex-wrap items-center gap-x-3 text-fg-muted">
                    <span className={amount ? "font-semibold text-fg" : ""}>
                      {amount
                        ? `${amount.toLocaleString("en-US")} ${d.pricing?.currency === "USD" ? "دولار" : "دينار"}`
                        : "بدون سعر"}
                    </span>
                    <span className={`font-semibold ${live ? "text-success" : "text-gold-deep"}`}>
                      {live ? "ظاهر في الموقع" : "مخفي"}
                    </span>
                  </span>
                </span>
              </Link>
              <RowActions
                id={Number(d.id)}
                name={d.name || "بدون اسم"}
                live={live}
                first={i === 0}
                last={i === docs.length - 1}
                ready={Boolean(d.name && d.mainImage && d.category && d.shortDescription)}
              />
            </li>
          );
        })}
      </ul>
    </main>
  );
}
