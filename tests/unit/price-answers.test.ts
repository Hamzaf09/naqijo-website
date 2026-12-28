import { describe, expect, it } from "vitest";
import { getAllGuides } from "@/content/guides";
import { cartridgePriceAnswer, filterPriceAnswer, priceText } from "@/lib/price-answers";

const jod = (amount: number, startingFrom = false) => ({ amount, currency: "JOD" as const, startingFrom });

describe("price answers", () => {
  it("quote the published prices", () => {
    const products = [
      { slug: "softener", price: jod(1100) },
      { slug: "jumbo-filter", price: jod(400, true) },
      { slug: "replacement-cartridge-set", price: jod(25, true) },
    ];
    expect(filterPriceAnswer(products, "ar")).toContain("الفلتر المركزي جامبو: من 400 د.أ، والسوفتنر المنزلي: 1,100 د.أ");
    expect(filterPriceAnswer(products, "en")).toContain("from 400 JOD");
    expect(cartridgePriceAnswer(products, "ar")).toContain("من 25 د.أ");
    expect(priceText(jod(250), "ar")).toBe("250 د.أ");
  });
  it("say nothing when no price is published", () => {
    expect(filterPriceAnswer([{ slug: "softener", price: null }], "ar")).toBeNull();
    expect(cartridgePriceAnswer([], "en")).toBeNull();
  });
  it("replace the cartridge question in the price guide", () => {
    for (const g of getAllGuides().filter((x) => x.showPrices)) expect(g.faqs?.at(-1)?.q.en).toMatch(/cartridges/);
  });
});
