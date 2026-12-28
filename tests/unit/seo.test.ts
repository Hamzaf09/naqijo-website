import { describe, expect, it } from "vitest";
import { getAllGuides } from "@/content/guides";
import { ammanQuestions, companyQuestions, consultationQuestions, maintenanceQuestions, systemTable } from "@/content/local-questions";
import { productSchema, siteGraph } from "@/lib/schema";

const product = { name: "ف", description: "و", image: "/a.webp", sku: "s", url: "https://x.test/p" };

describe("search data", () => {
  it("publishes an offer only when the product has a price", () => {
    expect(productSchema({ ...product, price: null })).not.toHaveProperty("offers");
    const fixed = productSchema({ ...product, price: { amount: 120, currency: "JOD", startingFrom: false }, availability: "out-of-stock" });
    expect(fixed.offers).toMatchObject({ "@type": "Offer", price: 120, priceCurrency: "JOD", availability: "https://schema.org/OutOfStock" });
    const from = productSchema({ ...product, price: { amount: 99, currency: "JOD", startingFrom: true } });
    expect(from.offers).toMatchObject({ "@type": "AggregateOffer", lowPrice: 99 });
  });
  it("links the business to its map listing and official profiles", () => {
    const business = siteGraph("ar")["@graph"].find((n) => n["@type"] === "LocalBusiness");
    expect(business).toMatchObject({ hasMap: expect.stringContaining("maps.app.goo.gl"), geo: { latitude: 31.9963697 } });
    expect((business as unknown as { sameAs: string[] }).sameAs).toHaveLength(2);
  });
  it("keeps guides unique, bilingual, and short enough for a search result", () => {
    const guides = getAllGuides();
    expect(new Set(guides.map((g) => g.slug)).size).toBe(guides.length);
    for (const g of guides) {
      for (const l of ["ar", "en"] as const) {
        expect((g.metaDescription?.[l] ?? g.description[l]).length, `${g.slug} ${l}`).toBeLessThanOrEqual(165);
        for (const s of g.sections) expect(s.heading[l] && s.body.every((b) => b[l])).toBeTruthy();
      }
      for (const r of g.related.filter((x) => x.href.startsWith("/guides/")))
        expect(guides.some((x) => `/guides/${x.slug}` === r.href), r.href).toBe(true);
    }
  });
  it("answers the same questions in both languages", () => {
    expect(ammanQuestions.ar).toHaveLength(ammanQuestions.en.length);
    expect(companyQuestions.ar).toHaveLength(companyQuestions.en.length);
    expect(consultationQuestions.ar).toHaveLength(consultationQuestions.en.length);
    expect(maintenanceQuestions.ar).toHaveLength(maintenanceQuestions.en.length);
    for (const t of Object.values(systemTable)) for (const r of t.rows) expect(r).toHaveLength(t.head.length);
  });
});
