import Image from "next/image";
import { RichText } from "@payloadcms/richtext-lexical/react";
import { Container, Section } from "@/ui/container";
import { Display, Lead } from "@/ui/typography";
import { Eyebrow } from "@/components/site/eyebrow";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { JsonLd } from "@/components/seo/json-ld";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { absoluteUrl } from "@/lib/seo";
import { formatDate } from "@/lib/format-date";
import type { Post } from "@/data/posts";
import type { Locale } from "@/i18n/routing";

/** Article body shared by /blog/[slug] and admin-written /guides/[slug]. */
export function PostArticle({
  post,
  locale,
  section,
}: {
  post: Post;
  locale: Locale;
  section: { label: string; path: "/blog" | "/guides" };
}) {
  const home = locale === "ar" ? "الرئيسية" : "Home";
  const path = `${section.path}/${post.slug}`;
  const { author } = post;

  return (
    <>
      <JsonLd
        data={[
          articleSchema({
            headline: post.title,
            description: post.metaDescription || post.excerpt || post.title,
            url: absoluteUrl(`/${locale}${path}`),
            locale,
            datePublished: post.date,
            // An article back-dated after its last edit must not claim to be modified earlier.
            dateModified: post.updatedAt > post.date ? post.updatedAt : post.date,
            ...(post.cover ? { image: post.cover.src } : {}),
            ...(author.isFounder ? { authorName: author.name } : {}),
          }),
          breadcrumbSchema(
            [
              { name: home, path: "/" },
              { name: section.label, path: section.path },
              { name: post.title, path },
            ],
            locale,
          ),
        ]}
      />

      <article>
        <header className="pt-10 sm:pt-14">
          <Container>
            <Breadcrumbs
              items={[
                { label: home, href: "/" },
                { label: section.label, href: section.path },
                { label: post.title },
              ]}
            />
            <div className="mx-auto mt-12 max-w-3xl">
              <Eyebrow>{section.label}</Eyebrow>
              <Display className="mt-6 text-[clamp(2rem,4.2vw,3.25rem)]">{post.title}</Display>
              {post.excerpt ? <Lead className="mt-6">{post.excerpt}</Lead> : null}
              <div className="mt-8 flex items-center gap-4">
                {author.photo ? (
                  <Image
                    src={author.photo}
                    alt=""
                    width={96}
                    height={96}
                    className="size-12 rounded-full object-cover"
                  />
                ) : null}
                <div className="text-[0.98rem]">
                  <p className="font-semibold text-fg">{author.name}</p>
                  <p className="text-fg-muted">
                    {author.title ? `${author.title} · ` : ""}
                    <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                  </p>
                </div>
              </div>
            </div>
            {post.cover ? (
              <div className="relative mx-auto mt-12 aspect-[16/9] max-w-5xl overflow-hidden rounded-[var(--radius-2xl)] bg-bg-subtle shadow-[var(--shadow-md)]">
                <Image
                  src={post.cover.src}
                  alt={post.cover.alt[locale] || post.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  className="object-cover"
                />
              </div>
            ) : null}
          </Container>
        </header>

        <Section>
          <Container>
            <div className="article-body mx-auto max-w-3xl font-text text-[1.15rem] leading-[1.95] text-fg">
              {post.content ? <RichText data={post.content} /> : null}
            </div>

            {post.gallery.length > 0 ? (
              <ul className="mx-auto mt-14 grid max-w-5xl gap-4 sm:grid-cols-2">
                {post.gallery.map((img) => (
                  <li
                    key={img.src}
                    className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] bg-bg-subtle"
                  >
                    <Image
                      src={img.src}
                      alt={img.alt[locale]}
                      fill
                      sizes="(max-width: 640px) 100vw, 500px"
                      className="object-cover"
                    />
                  </li>
                ))}
              </ul>
            ) : null}

            {post.tags.length > 0 ? (
              <ul className="mx-auto mt-12 flex max-w-3xl flex-wrap gap-2.5 border-t border-border pt-8">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-full bg-bg-blue px-4 py-1.5 text-sm text-primary">
                    {t}
                  </li>
                ))}
              </ul>
            ) : null}
          </Container>
        </Section>
      </article>
    </>
  );
}
