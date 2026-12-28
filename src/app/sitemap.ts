import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getServerURL } from "@/lib/env";
import { getProductCategories, getProductSlugs } from "@/data/products";
import { getServiceSlugs } from "@/data/services";
import { getProjectSlugs } from "@/data/projects";
import { getAllGuides, getGuideSlugs } from "@/data/guides";
import { getPosts, type Post } from "@/data/posts";
import { categoryContent } from "@/content/product-categories";

const staticRoutes = [
  "",
  "/about",
  "/blog",
  "/commercial-water-treatment",
  "/consultation",
  "/contact",
  "/faq",
  "/guides",
  "/maintenance",
  "/privacy",
  "/products",
  "/projects",
  "/services",
  "/terms",
  "/water-filters-amman",
] as const;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getServerURL();

  // Slugs come from the CMS; fall back to empty lists so a build with an
  // unreachable/empty DB still produces a valid sitemap of the static routes.
  const [productSlugs, serviceSlugs, projectSlugs, guideSlugs, categories, ...posts] = await Promise.all([
    getProductSlugs().catch(() => [] as string[]),
    getServiceSlugs().catch(() => [] as string[]),
    getProjectSlugs().catch(() => [] as string[]),
    getGuideSlugs().catch(() => [] as string[]),
    getProductCategories().catch(() => []),
    // Never reject: getPosts returns [] when the database is unreachable.
    ...routing.locales.flatMap((l) => [getPosts("article", l), getPosts("guide", l)]),
  ]);

  const categoryRoutes = [
    ...new Set([...Object.keys(categoryContent), ...categories.map((c) => c.key)]),
  ].map((key) => `/products/category/${key}`);

  // Every canonical URL points at its ar/en language alternates (hreflang) so
  // search engines cluster the two locales instead of treating them as dupes.
  const paths = [
    ...staticRoutes,
    ...categoryRoutes,
    ...productSlugs.map((s) => `/products/${s}`),
    ...serviceSlugs.map((s) => `/services/${s}`),
    ...projectSlugs.map((s) => `/projects/${s}`),
    ...guideSlugs.map((s) => `/guides/${s}`),
  ];

  // Dates only where the real one is known: a sitemap that says "changed today"
  // on every visit teaches search engines to ignore its dates.
  const changed = new Map((await getAllGuides()).map((g) => [`/guides/${g.slug}`, g.dateModified]));

  const urls: MetadataRoute.Sitemap = [];
  for (const path of paths) {
    const languages = {
      ar: `${base}/ar${path}`,
      en: `${base}/en${path}`,
    };
    for (const [i, locale] of routing.locales.entries()) {
      // posts[] holds [articles, guides] per language; an empty blog is not indexed.
      if (path === "/blog" && !posts[i * 2]?.length) continue;
      urls.push({
        url: `${base}/${locale}${path}`,
        ...(changed.has(path) ? { lastModified: changed.get(path) } : {}),
        alternates: { languages },
      });
    }
  }

  // Posts are listed only in the languages they are written in.
  const byPath = new Map<string, Post>();
  for (const p of posts.flat()) {
    if (p.kind === "guide" && guideSlugs.includes(p.slug)) continue; // already listed above
    byPath.set(`/${p.kind === "guide" ? "guides" : "blog"}/${p.slug}`, p);
  }
  for (const [path, p] of byPath) {
    const languages = Object.fromEntries(p.locales.map((l) => [l, `${base}/${l}${path}`]));
    for (const l of p.locales) {
      urls.push({
        url: `${base}/${l}${path}`,
        lastModified: new Date(p.updatedAt),
        alternates: { languages },
      });
    }
  }
  return urls;
}
