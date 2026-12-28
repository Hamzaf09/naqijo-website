import { cache } from "react";
import type { SerializedEditorState } from "lexical";
import type { Where } from "payload";
import { getPayloadClient } from "@/lib/payload/client";
import { mapMedia, type MediaImage } from "@/lib/payload/map";
import { siteConfig } from "@/config/site";
import type { Locale } from "@/i18n/routing";

/**
 * Articles written in the admin (`posts` collection), read one language at a
 * time: a post appears in a language only when it has its own title in it, so
 * English readers never land on an untranslated Arabic article.
 */
export type PostKind = "article" | "guide";

export interface Post {
  slug: string;
  kind: PostKind;
  title: string;
  excerpt: string;
  content: SerializedEditorState | null;
  cover: MediaImage | null;
  gallery: MediaImage[];
  tags: string[];
  author: { name: string; title: string; photo: string | null; isFounder: boolean };
  date: string; // ISO
  updatedAt: string; // ISO
  metaTitle: string | null;
  metaDescription: string | null;
  ogImage: MediaImage | null;
  /** Languages this post is written in. */
  locales: Locale[];
}

const LOCALES: Locale[] = ["ar", "en"];

/* eslint-disable @typescript-eslint/no-explicit-any */
const text = (v: any, locale: Locale): string => {
  const s = v && typeof v === "object" ? v[locale] : v;
  return typeof s === "string" ? s.trim() : "";
};

function mapPost(doc: any, locale: Locale): Post | null {
  const locales = LOCALES.filter((l) => text(doc.title, l));
  if (!locales.includes(locale)) return null;
  const isFounder = doc.author !== "team";
  const f = siteConfig.founder;
  const content = doc.content?.[locale];
  return {
    slug: String(doc.slug),
    kind: doc.kind === "guide" ? "guide" : "article",
    title: text(doc.title, locale),
    excerpt: text(doc.excerpt, locale),
    content: content?.root ? content : null,
    cover: mapMedia(doc.coverImage),
    gallery: (Array.isArray(doc.gallery) ? doc.gallery : [])
      .map(mapMedia)
      .filter((m: MediaImage | null): m is MediaImage => m !== null),
    tags: (Array.isArray(doc.tags) ? doc.tags : [])
      .map((t: any) => text(t.tag, locale))
      .filter(Boolean),
    author: isFounder
      ? { name: f.name[locale], title: f.title[locale], photo: f.photo, isFounder }
      : {
          name: locale === "ar" ? "فريق نقي الرابية" : "NaqiJo team",
          title: "",
          photo: null,
          isFounder,
        },
    date: String(doc.date || doc.publishedAt || doc.createdAt),
    updatedAt: String(doc.updatedAt),
    metaTitle: text(doc.seo?.metaTitle, locale) || null,
    metaDescription: text(doc.seo?.metaDescription, locale) || null,
    ogImage: mapMedia(doc.seo?.ogImage),
    locales,
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

const published = (kind: PostKind): { and: Where[] } => ({
  and: [{ _status: { equals: "published" } }, { kind: { equals: kind } }],
});

/** Published posts in `locale`, newest first. Empty when the database is unreachable. */
export const getPosts = cache(async (kind: PostKind, locale: Locale): Promise<Post[]> => {
  try {
    const payload = await getPayloadClient();
    const res = await payload.find({
      collection: "posts",
      locale: "all",
      where: published(kind),
      sort: "-date",
      limit: 200,
      depth: 1,
    });
    return res.docs.map((d) => mapPost(d, locale)).filter((p): p is Post => p !== null);
  } catch (err) {
    console.error("[posts] list read failed.", err);
    return [];
  }
});

export async function getPostBySlug(
  kind: PostKind,
  slug: string,
  locale: Locale,
): Promise<Post | null> {
  // A read failure throws: caching a 404 for a real article would be worse
  // than serving the previously generated page.
  const payload = await getPayloadClient();
  const res = await payload.find({
    collection: "posts",
    locale: "all",
    where: { and: [...published(kind).and, { slug: { equals: slug } }] },
    limit: 1,
    depth: 1,
  });
  return res.docs[0] ? mapPost(res.docs[0], locale) : null;
}
