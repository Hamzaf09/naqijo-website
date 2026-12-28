import { siteConfig, googleConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/seo";
import type { Locale } from "@/i18n/routing";
import type { AvailabilityKey, ProductPrice } from "@/data/product-types";

/**
 * Centralized Schema.org (JSON-LD) builders. Only verified company facts are
 * used (name, founding year 2008, contact, areas served); nothing invented.
 * Stable @id anchors let nodes reference each other across pages.
 */

const ORG_ID = `${absoluteUrl()}/#organization`;
const WEBSITE_ID = `${absoluteUrl()}/#website`;
const LOCALBUSINESS_ID = `${absoluteUrl()}/#localbusiness`;

const names: Record<Locale, string> = {
  ar: "نقي الرابية للمياه والطاقة",
  en: "Naqi Al Rabia Water & Energy",
};

const descriptions: Record<Locale, string> = {
  ar: "نقي الرابية للمياه والطاقة، تأسست عام 2008، شركة متخصصة في فلترة المياه وتنقيتها ومعالجتها وحلول المياه والطاقة المتكاملة للمنازل والأعمال.",
  en: "Naqi Al Rabia Water & Energy, founded in 2008, specializes in water filtration, purification, treatment, and integrated water and energy solutions for homes and businesses.",
};

// Verified from the company description (operations & branches).
const AREA_SERVED = ["Jordan", "Saudi Arabia", "Qatar", "United Arab Emirates"];

/**
 * All verified brand variants, so search/AI treat NaqiJo = Naqi Al Rabia =
 * نقي الرابية as ONE entity. Returns the variants EXCLUDING the node's own
 * primary `name` (to avoid listing a name as its own alternate).
 */
function alternateNames(primary: string): string[] {
  const all = [
    names.ar, // نقي الرابية للمياه والطاقة
    names.en, // Naqi Al Rabia Water & Energy
    siteConfig.brand.ar, // نقي الرابية
    siteConfig.brand.en, // NaqiJo
    "Naqi Al Rabia",
  ];
  return [...new Set(all)].filter((n) => n !== primary);
}

const SAME_AS = (Object.values(siteConfig.social) as string[]).filter(
  (u) => typeof u === "string" && u.length > 0,
);

function postalAddress(locale: Locale) {
  return locale === "ar"
    ? {
        "@type": "PostalAddress",
        streetAddress: "خلدا، شارع وصفي التل، مجمع فهد جريسات، الطابق الثاني",
        addressLocality: "عمّان",
        addressCountry: "JO",
      }
    : {
        "@type": "PostalAddress",
        streetAddress: "Khalda, Wasfi Al Tal Street, Fahed Jarissat Complex, Second Floor",
        addressLocality: "Amman",
        addressCountry: "JO",
      };
}

function organizationNode(locale: Locale) {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: names[locale],
    alternateName: alternateNames(names[locale]),
    url: absoluteUrl(`/${locale}`),
    logo: absoluteUrl("/icon-512.png"),
    image: absoluteUrl("/icon-512.png"),
    description: descriptions[locale],
    foundingDate: "2008",
    founder: { "@type": "Person", name: siteConfig.founder.name[locale] },
    areaServed: AREA_SERVED,
    email: siteConfig.email,
    telephone: siteConfig.phones[0],
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phones[0],
      contactType: "customer service",
      areaServed: "JO",
      availableLanguage: ["Arabic", "English"],
    },
  };
}

function localBusinessNode(locale: Locale) {
  return {
    "@type": "LocalBusiness",
    "@id": LOCALBUSINESS_ID,
    name: names[locale],
    alternateName: alternateNames(names[locale]),
    url: absoluteUrl(`/${locale}`),
    logo: absoluteUrl("/icon-512.png"),
    image: absoluteUrl("/images/brand/og-default.jpg"),
    description: descriptions[locale],
    telephone: siteConfig.phones[0],
    email: siteConfig.email,
    address: postalAddress(locale),
    geo: { "@type": "GeoCoordinates", ...siteConfig.geo },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: siteConfig.officeHours.days,
      opens: siteConfig.officeHours.opens,
      closes: siteConfig.officeHours.closes,
    },
    areaServed: AREA_SERVED,
    // Only emitted when a real, verified Google Maps URL is configured — never a
    // fabricated map link. Same for sameAs (empty until official profiles exist).
    ...(googleConfig.mapsUrl ? { hasMap: googleConfig.mapsUrl } : {}),
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
    parentOrganization: { "@id": ORG_ID },
  };
}

function websiteNode(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: names[locale],
    alternateName: "NaqiJo",
    url: absoluteUrl(`/${locale}`),
    inLanguage: locale,
    publisher: { "@id": ORG_ID },
  };
}

/** Site-wide graph (Organization + LocalBusiness + WebSite) — inject once in the layout. */
export function siteGraph(locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(locale), localBusinessNode(locale), websiteNode(locale)],
  };
}

export interface Crumb {
  name: string;
  /** Path WITHOUT locale prefix, e.g. "/products". */
  path: string;
}

export function breadcrumbSchema(items: Crumb[], locale: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: absoluteUrl(`/${locale}${c.path === "/" ? "" : c.path}`),
    })),
  };
}

const schemaAvailability: Record<AvailabilityKey, string> = {
  available: "https://schema.org/InStock",
  "on-order": "https://schema.org/BackOrder",
  "out-of-stock": "https://schema.org/OutOfStock",
};

/** Only for products with a published price, so it always matches the page. */
function offer(price: ProductPrice, availability: AvailabilityKey = "available", url: string) {
  const common = {
    priceCurrency: price.currency,
    availability: schemaAvailability[availability],
    url,
    seller: { "@id": ORG_ID },
  };
  return price.startingFrom
    ? { "@type": "AggregateOffer", lowPrice: price.amount, offerCount: 1, ...common }
    : { "@type": "Offer", price: price.amount, ...common };
}

export function productSchema(opts: {
  name: string;
  description: string;
  image: string;
  category?: string;
  sku: string;
  url: string;
  price?: ProductPrice | null;
  availability?: AvailabilityKey;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: opts.name,
    description: opts.description,
    image: opts.image.startsWith("http") ? opts.image : absoluteUrl(opts.image),
    brand: { "@type": "Brand", name: "Naqi Al Rabia" },
    ...(opts.category ? { category: opts.category } : {}),
    sku: opts.sku,
    url: opts.url,
    manufacturer: { "@id": ORG_ID },
    ...(opts.price ? { offers: offer(opts.price, opts.availability, opts.url) } : {}),
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  url: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    serviceType: opts.name,
    url: opts.url,
    ...(opts.image
      ? { image: opts.image.startsWith("http") ? opts.image : absoluteUrl(opts.image) }
      : {}),
    provider: { "@id": ORG_ID },
    areaServed: AREA_SERVED,
  };
}

export function articleSchema(opts: {
  headline: string;
  description: string;
  url: string;
  locale: Locale;
  datePublished: string;
  dateModified?: string;
  image?: string;
  /** Set only for articles really signed by a person (the founder). */
  authorName?: string;
  /** Pages the article takes its figures from. */
  citation?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.headline,
    description: opts.description,
    url: opts.url,
    inLanguage: opts.locale,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    ...(opts.image
      ? { image: opts.image.startsWith("http") ? opts.image : absoluteUrl(opts.image) }
      : {}),
    // Company-authored unless the admin marked the founder as the author.
    author: opts.authorName
      ? { "@type": "Person", name: opts.authorName, worksFor: { "@id": ORG_ID } }
      : { "@id": ORG_ID, name: names[opts.locale] },
    publisher: { "@id": ORG_ID },
    ...(opts.citation ? { citation: opts.citation } : {}),
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function faqPageSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}
