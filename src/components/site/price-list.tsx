import { Link } from "@/i18n/navigation";
import { H2 } from "@/ui/typography";
import { priceText } from "@/lib/price-answers";
import type { Locale, Product } from "@/data/product-types";

/** Every product with a published price, read from the CMS. Hidden when there is none. */
export function PriceList({ products, locale }: { products: Product[]; locale: Locale }) {
  const priced = products.filter((p) => p.price);
  if (priced.length === 0) return null;
  return (
    <div>
      <H2 className="text-[clamp(1.5rem,2.4vw,2rem)]">
        {locale === "ar" ? "أسعار فلاتر وأجهزة نقي الرابية" : "Naqi Al Rabia prices"}
      </H2>
      <ul className="mt-8 rounded-[var(--radius-xl)] border border-border bg-surface">
        {priced.map((p) => (
          <li key={p.slug} className="flex items-baseline justify-between gap-6 border-b border-border px-5 py-4 last:border-0">
            <Link href={`/products/${p.slug}`} className="font-medium text-fg hover:text-primary">
              {p.name[locale]}
            </Link>
            <span className="shrink-0 font-display font-bold text-primary">{priceText(p.price!, locale)}</span>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-fg-muted">
        {locale === "ar"
          ? "الأسعار بالدينار الأردني. اسألنا عن التوصيل والتركيب عند الطلب."
          : "Prices are in Jordanian dinars. Ask us about delivery and installation when you order."}
      </p>
    </div>
  );
}
