import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import type { Post } from "@/data/posts";
import type { Locale } from "@/i18n/routing";

export function postMetadata(post: Post, locale: Locale, base: "/blog" | "/guides"): Metadata {
  const image = post.ogImage ?? post.cover;
  return pageMetadata({
    locale,
    path: `${base}/${post.slug}`,
    title: post.metaTitle ?? post.title,
    description: post.metaDescription ?? (post.excerpt || undefined),
    ...(image ? { image: { url: image.src, alt: image.alt[locale] || post.title } } : {}),
    type: "article",
    locales: post.locales,
  });
}
