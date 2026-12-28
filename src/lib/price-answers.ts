import type { Locale, Product, ProductPrice } from "@/data/product-types";

type Priced = Pick<Product, "slug" | "price">;

/** "من 400 د.أ" / "from 400 JOD" */
export function priceText(price: ProductPrice, locale: Locale): string {
  const amount = price.amount.toLocaleString("en-US");
  const unit = price.currency === "USD" ? (locale === "ar" ? "دولار" : "USD") : locale === "ar" ? "د.أ" : "JOD";
  const from = price.startingFrom ? (locale === "ar" ? "من " : "from ") : "";
  return `${from}${amount} ${unit}`;
}

const mainSystems = [
  { slug: "ro-system-7stage", ar: "نظام RO بسبع مراحل", en: "seven-stage RO system" },
  { slug: "jumbo-filter", ar: "الفلتر المركزي جامبو", en: "Jumbo whole-home filter" },
  { slug: "softener", ar: "السوفتنر المنزلي", en: "home softener" },
];

/**
 * Answer to "how much does a filter cost", built from the prices set in the
 * admin so it can never disagree with the product pages. Null when none is
 * published (or the CMS cannot be read): the caller keeps its general answer.
 */
export function filterPriceAnswer(products: Priced[], locale: Locale): string | null {
  const parts = mainSystems.flatMap((s) => {
    const price = products.find((p) => p.slug === s.slug)?.price;
    return price ? [`${s[locale]}: ${priceText(price, locale)}`] : [];
  });
  if (parts.length === 0) return null;
  return locale === "ar"
    ? `أسعار نقي الرابية: ${parts.join("، و")}. يحدد فحص المياه النظام الذي يناسب بيتك، والفحص مجاني.`
    : `Naqi Al Rabia prices: ${parts.join("; ")}. A free water test shows which system suits your home.`;
}

export function cartridgePriceAnswer(products: Priced[], locale: Locale): string | null {
  const price = products.find((p) => p.slug === "replacement-cartridge-set")?.price;
  if (!price) return null;
  return locale === "ar"
    ? `سعر طقم الحشوات البديلة لدى نقي الرابية ${priceText(price, locale)}، ويختلف حسب نوع الجهاز. أرسل صورة الفلتر على واتساب 0792900008 لتعرف السعر الدقيق.`
    : `A replacement cartridge set at Naqi Al Rabia costs ${priceText(price, locale)}, depending on the unit. Send a photo of your filter on WhatsApp, +962 79 290 0008, for an exact price.`;
}
