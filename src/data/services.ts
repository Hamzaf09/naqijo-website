import type { LocalizedString, LocalizedRichText } from "@/data/product-types";
import { cache } from "react";
import { getPayloadClient } from "@/lib/payload/client";
import { L, mapMedia, type MediaImage } from "@/lib/payload/map";
import { toRichText } from "@/lib/rich-text";
import { services as staticServices } from "@/content/services";
import { approvedImages, type ApprovedImageKey } from "@/config/images";

/**
 * Service data access. Published services in the admin are what the site shows;
 * the committed content in `src/content/services.ts` takes over whenever the
 * database is unreachable, returns nothing usable, or has no services — a
 * database problem must never turn /services/* into a 500 (it once did).
 */

export interface ServiceFeature {
  title: LocalizedString;
  description: LocalizedString;
}

export interface Service {
  slug: string;
  order: number;
  icon: string | null;
  name: LocalizedString;
  headline: LocalizedString;
  shortDescription: LocalizedString;
  fullDescription: LocalizedRichText | null;
  heroImage: MediaImage | null;
  gallery: MediaImage[];
  features: ServiceFeature[];
  process: LocalizedString[];
}

/** Fixed display order (matches the previous CMS `order`). */
const SLUG_ORDER = ["water", "kitchen", "solar", "protection"] as const;

function resolveImage(key: ApprovedImageKey): MediaImage {
  const img = approvedImages[key];
  return { src: img.src, width: img.width, height: img.height, alt: img.alt };
}

/** Zip the locale-first static content into a field-localized Service. */
function buildService(slug: string): Service | null {
  const ar = staticServices.ar[slug];
  const en = staticServices.en[slug];
  if (!ar || !en) return null;

  return {
    slug,
    order: parseInt(ar.index, 10) || 0,
    icon: null,
    name: { ar: ar.eyebrow, en: en.eyebrow },
    headline: { ar: ar.title, en: en.title },
    shortDescription: { ar: ar.lead, en: en.lead },
    fullDescription: {
      ar: toRichText(ar.overview, "rtl"),
      en: toRichText(en.overview, "ltr"),
    },
    heroImage: resolveImage(ar.image),
    gallery: [],
    features: ar.features.map((f, i) => ({
      title: { ar: f.t, en: en.features[i]?.t ?? f.t },
      description: { ar: f.d, en: en.features[i]?.d ?? f.d },
    })),
    process: ar.process.map((p, i) => ({ ar: p, en: en.process[i] ?? p })),
  };
}

const staticServiceList = (): Service[] =>
  SLUG_ORDER.map(buildService).filter((s): s is Service => s !== null);

/* eslint-disable @typescript-eslint/no-explicit-any */
function mapService(doc: any): Service | null {
  const slug = typeof doc.slug === "string" ? doc.slug : "";
  const name = L(doc.name);
  if (!slug || !name.ar) return null;
  const full = doc.fullDescription;
  const headline = L(doc.headline);
  return {
    slug,
    order: typeof doc.order === "number" ? doc.order : 0,
    icon: typeof doc.icon === "string" ? doc.icon : null,
    name,
    headline: headline.ar ? headline : name,
    shortDescription: L(doc.shortDescription),
    fullDescription:
      full?.ar?.root || full?.en?.root
        ? { ar: full.ar ?? full.en, en: full.en ?? full.ar }
        : null,
    // Keep the approved photo when the admin has not chosen one.
    heroImage: mapMedia(doc.heroImage) ?? buildService(slug)?.heroImage ?? null,
    gallery: (Array.isArray(doc.gallery) ? doc.gallery : [])
      .map(mapMedia)
      .filter((m: MediaImage | null): m is MediaImage => m !== null),
    features: (Array.isArray(doc.features) ? doc.features : []).map((f: any) => ({
      title: L(f.title),
      description: L(f.description),
    })),
    process: (Array.isArray(doc.process) ? doc.process : []).map((p: any) => L(p.step)),
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/** One read per request, shared by the listing, detail and metadata calls. */
export const getAllServices = cache(async (): Promise<Service[]> => {
  try {
    const payload = await getPayloadClient();
    const res = await payload.find({
      collection: "services",
      locale: "all",
      where: { _status: { equals: "published" } },
      sort: "order",
      limit: 50,
      depth: 1,
    });
    const list = res.docs.map(mapService).filter((s): s is Service => s !== null);
    if (list.length > 0) return list;
  } catch (err) {
    console.error("[services] CMS read failed — using built-in content.", err);
  }
  return staticServiceList();
});

export async function getServiceBySlug(slug: string): Promise<Service | null> {
  return (await getAllServices()).find((s) => s.slug === slug) ?? null;
}

export async function getServiceSlugs(): Promise<string[]> {
  return (await getAllServices()).map((s) => s.slug);
}
