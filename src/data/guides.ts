import {
  getAllGuides as staticGetAll,
  getGuideBySlug as staticGetBySlug,
  guideSlugs as staticSlugs,
  type Guide,
} from "@/content/guides";
import { cache } from "react";
import { approvedImages } from "@/config/images";
import type { Locale } from "@/i18n/routing";
import { getPosts, type Post } from "./posts";

/**
 * Guide data access. The committed guides (`src/content/guides.ts`) always
 * exist, even without a database; posts of kind "guide" from the admin are
 * added to them, and replace a built-in guide that has the same slug.
 */

export type { Guide } from "@/content/guides";

export async function getAllGuides(): Promise<Guide[]> {
  return staticGetAll();
}

export async function getGuideBySlug(slug: string): Promise<Guide | null> {
  return staticGetBySlug(slug) ?? null;
}

export async function getGuideSlugs(): Promise<string[]> {
  return [...staticSlugs];
}

/** Admin-written guides; a database problem leaves just the built-in ones. */
const guidePosts = cache((locale: Locale) => getPosts("guide", locale));

export async function getGuidePost(slug: string, locale: Locale): Promise<Post | null> {
  return (await guidePosts(locale)).find((p) => p.slug === slug) ?? null;
}

export interface GuideCard {
  slug: string;
  title: string;
  description: string;
  image: string;
}

/** Everything listed on /guides: admin guides first, then the built-in ones. */
export async function getGuideCards(locale: Locale): Promise<GuideCard[]> {
  const posts = await guidePosts(locale);
  const taken = new Set(posts.map((p) => p.slug));
  return [
    ...posts.map((p) => ({
      slug: p.slug,
      title: p.title,
      description: p.excerpt,
      image: p.cover?.src ?? approvedImages.crystalWater.src,
    })),
    ...staticGetAll()
      .filter((g) => !taken.has(g.slug))
      .map((g) => ({
        slug: g.slug,
        title: g.title[locale],
        description: g.description[locale],
        image: approvedImages[g.image].src,
      })),
  ];
}
