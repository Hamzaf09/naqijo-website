import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { requireLocale, routing } from "@/i18n/routing";
import { postMetadata } from "@/lib/post-metadata";
import { CtaBand } from "@/components/site/cta-band";
import { PostArticle } from "@/components/site/post-article";
import { getPostBySlug, getPosts } from "@/data/posts";

export const dynamicParams = true;
export const revalidate = 300;

type Props = { params: Promise<{ locale: string; slug: string }> };

export async function generateStaticParams() {
  const lists = await Promise.all(
    routing.locales.map(async (locale) =>
      (await getPosts("article", locale)).map((p) => ({ locale, slug: p.slug })),
    ),
  );
  return lists.flat();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: requested, slug } = await params;
  const locale = requireLocale(requested);
  const post = await getPostBySlug("article", slug, locale);
  return post ? postMetadata(post, locale, "/blog") : {};
}

export default async function BlogPostPage({ params }: Props) {
  const { locale: requested, slug } = await params;
  const locale = requireLocale(requested);
  setRequestLocale(locale);
  const post = await getPostBySlug("article", slug, locale);
  if (!post) notFound();

  return (
    <>
      <PostArticle
        post={post}
        locale={locale}
        section={{ label: locale === "ar" ? "المدونة" : "Blog", path: "/blog" }}
      />
      <CtaBand
        eyebrow={locale === "ar" ? "لنبدأ" : "Let's begin"}
        title={
          locale === "ar"
            ? "لنصمّم الحل الأنسب لمنزلك."
            : "Let's design the right solution for your home."
        }
        subtitle={
          locale === "ar"
            ? "استشارةٌ مجانية تبدأ بفحص جودة مياهك."
            : "A free consultation that starts with assessing your water quality."
        }
        locale={locale}
      />
    </>
  );
}
