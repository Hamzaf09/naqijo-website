import { cache } from "react";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { requireLocale, routing } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { Container, Section } from "@/ui/container";
import { PageHero } from "@/components/site/page-hero";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { ProductCard } from "@/components/site/product-card";
import { CtaBand } from "@/components/site/cta-band";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { getCmsCategory, getProductCategories, getProductsByCategory } from "@/data/products";
import {
  getCategoryContent,
  categoryContent,
  type CategoryContent,
} from "@/content/product-categories";
import { termForCategory } from "@/content/terminology";
import { AlsoKnownAs } from "@/components/site/also-known-as";
import { getCategoryLabel } from "@/data/products.static";
import { approvedImages } from "@/config/images";

// Categories created in the admin get a page on first visit.
export const dynamicParams = true;
export const revalidate = 300;

export async function generateStaticParams() {
  const keys = new Set([
    ...Object.keys(categoryContent),
    ...(await getProductCategories()).map((c) => c.key),
  ]);
  return routing.locales.flatMap((locale) =>
    [...keys].map((category) => ({ locale, category })),
  );
}

/**
 * Written landing copy for the core categories; categories added in the admin
 * use their own name and description. Null = no such category (404).
 */
const resolveContent = cache(
  async (key: string): Promise<(Omit<CategoryContent, "image"> & Partial<Pick<CategoryContent, "image">>) | null> => {
    const written = getCategoryContent(key);
    if (written) return written;
    const c = await getCmsCategory(key);
    if (!c) return null;
    const lead = {
      ar: c.description.ar || `تصفّح منتجات ${c.label.ar} من نقي الرابية.`,
      en: c.description.en || `Browse ${c.label.en} from Naqi Al Rabia.`,
    };
    return { key, title: c.label, metaTitle: c.label, metaDescription: lead, lead, intro: [] };
  },
);

/** Contextual guide links per category (created in the guides section). */
const categoryGuides: Record<string, string[]> = {
  "drinking-water": ["choosing-a-water-filter", "reverse-osmosis-vs-filtration", "seven-stage-water-filters"],
  "water-softening": ["hard-water-and-water-softeners"],
  "central-filtration": ["central-vs-drinking-water-filter", "choosing-a-water-filter"],
  "filter-cartridges": ["water-filter-maintenance-signs"],
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale, category } = await params;
  const locale = requireLocale(requestedLocale);
  const c = await resolveContent(category);
  if (!c) return {};
  return pageMetadata({
    locale,
    path: `/products/category/${category}`,
    title: c.metaTitle[locale],
    description: c.metaDescription[locale],
    ...(c.image ? { image: { url: approvedImages[c.image].src, alt: c.title[locale] } } : {}),
  });
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ locale: string; category: string }>;
}) {
  const { locale: requestedLocale, category } = await params;
  const locale = requireLocale(requestedLocale);
  setRequestLocale(locale);

  const content = await resolveContent(category);
  if (!content) notFound();

  const products = await getProductsByCategory(category);
  const label = getCategoryLabel(category)?.[locale] ?? content.title[locale];
  const guides = categoryGuides[category] ?? [];
  const akaTerms = termForCategory(category)?.aka[locale] ?? [];

  const home = locale === "ar" ? "الرئيسية" : "Home";
  const productsLabel = locale === "ar" ? "المنتجات" : "Products";
  const crumbs = [
    { label: home, href: "/" },
    { label: productsLabel, href: "/products" },
    { label: content.title[locale] },
  ];
  const breadcrumbLd = breadcrumbSchema(
    [
      { name: home, path: "/" },
      { name: productsLabel, path: "/products" },
      { name: content.title[locale], path: `/products/category/${category}` },
    ],
    locale,
  );

  return (
    <>
      <JsonLd data={breadcrumbLd} />

      <section className="pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs items={crumbs} />
        </Container>
      </section>

      <PageHero
        eyebrow={label}
        title={content.title[locale]}
        lead={content.lead[locale]}
        image={content.image}
        locale={locale}
      />

      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-8">
              {content.intro.map((p, i) => (
                <p
                  key={i}
                  className="font-text text-[1.15rem] leading-[1.95] text-fg [&:not(:first-child)]:mt-5"
                >
                  {p[locale]}
                </p>
              ))}

              <AlsoKnownAs terms={akaTerms} locale={locale} />

              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[1.02rem]">
                <Link href="/services/water" className="font-medium text-primary hover:text-[var(--primary-hover)]">
                  {locale === "ar" ? "حلول المياه ←" : "Water solutions →"}
                </Link>
                <Link href="/consultation" className="font-medium text-primary hover:text-[var(--primary-hover)]">
                  {locale === "ar" ? "استشارة هندسية مجانية ←" : "Free engineering consultation →"}
                </Link>
                <Link href="/maintenance" className="font-medium text-primary hover:text-[var(--primary-hover)]">
                  {locale === "ar" ? "الصيانة ←" : "Maintenance →"}
                </Link>
              </div>

              {guides.length > 0 ? (
                <div className="mt-6 text-[1.02rem] text-fg-muted">
                  <span className="me-2">{locale === "ar" ? "اقرأ أيضاً:" : "Read also:"}</span>
                  {guides.map((g, i) => (
                    <span key={g}>
                      {i > 0 ? <span className="mx-2 text-border-strong">·</span> : null}
                      <Link href={`/guides/${g}`} className="text-primary hover:text-[var(--primary-hover)]">
                        {guideTitles[g]?.[locale] ?? g}
                      </Link>
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </div>

          {products.length > 0 ? (
            <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {products.map((p, i) => (
                <Reveal key={p.slug} as="div">
                  <ProductCard product={p} locale={locale} priority={i < 3} />
                </Reveal>
              ))}
            </RevealGroup>
          ) : null}

          <div className="mt-12">
            <Link href="/products" className="font-medium text-primary hover:text-[var(--primary-hover)]">
              {locale === "ar" ? "→ تصفّح كل المنتجات" : "→ Browse all products"}
            </Link>
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow={locale === "ar" ? "غير متأكد؟" : "Not sure?"}
        title={
          locale === "ar"
            ? "لنوصي بالحل الأنسب لمنزلك."
            : "Let's recommend the right solution for your home."
        }
        subtitle={
          locale === "ar"
            ? "احجز استشارة مجانية ونبدأ بفحص جودة مياهك."
            : "Book a free consultation and we'll start by assessing your water quality."
        }
        locale={locale}
      />
    </>
  );
}

/** Short, human titles for the contextual guide links above. */
const guideTitles: Record<string, Record<string, string>> = {
  "choosing-a-water-filter": {
    ar: "كيف تختار فلتر مياه مناسب",
    en: "How to choose a water filter",
  },
  "reverse-osmosis-vs-filtration": {
    ar: "التناضح العكسي RO مقابل الأنظمة الأخرى",
    en: "Reverse osmosis vs other systems",
  },
  "hard-water-and-water-softeners": {
    ar: "عسر المياه وأجهزة التليين (سوفتنر)",
    en: "Hard water and water softeners",
  },
  "seven-stage-water-filters": {
    ar: "فلتر 7 مراحل: كم مرحلة تحتاج؟",
    en: "7-stage filters: how many stages?",
  },
  "central-vs-drinking-water-filter": {
    ar: "الفلتر المركزي أم فلتر الشرب؟",
    en: "Central vs drinking-water filter",
  },
  "water-filter-maintenance-signs": {
    ar: "متى يحتاج فلترك إلى صيانة؟",
    en: "When your filter needs maintenance",
  },
};
