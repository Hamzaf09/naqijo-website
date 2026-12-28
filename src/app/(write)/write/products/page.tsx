import Link from "next/link";
import { Plus } from "lucide-react";
import { mapMedia } from "@/lib/payload/map";
import { getWriter, SignIn } from "../staff";

export const metadata = { title: "منتجات نقي الرابية" };
export const dynamic = "force-dynamic";

/** Every product with its price; tapping one opens it for editing. */
export default async function ProductsPage() {
  const { payload, user, signedIn } = await getWriter();
  if (!user) return <SignIn signedIn={signedIn} what="products" />;

  const { docs } = await payload.find({
    collection: "products",
    locale: "ar",
    draft: true,
    sort: "order",
    limit: 500,
    depth: 1,
    user,
    overrideAccess: false,
  });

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
      <p className="mt-6 text-lg text-fg-muted">لتغيير السعر أو الصورة، اضغط على المنتج.</p>

      <ul className="mt-4 space-y-3">
        {docs.map((d) => {
          const image = mapMedia(d.mainImage);
          const amount = d.pricing?.amount;
          return (
            <li key={d.id}>
              <Link
                href={`/write/products/${d.id}`}
                className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-3 hover:border-naqi-blue"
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
                    {d._status === "published" ? null : (
                      <span className="font-semibold text-gold-deep">غير منشور</span>
                    )}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
