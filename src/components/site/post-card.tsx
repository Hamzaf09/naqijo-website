import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { LinkArrow } from "@/components/site/link-arrow";
import type { Post } from "@/data/posts";
import type { Locale } from "@/i18n/routing";
import { formatDate } from "@/lib/format-date";

export function PostCard({
  post,
  locale,
  priority = false,
}: {
  post: Post;
  locale: Locale;
  priority?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-[var(--shadow-xs)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lg)]"
    >
      {post.cover ? (
        <div className="relative aspect-[16/10] overflow-hidden bg-bg-subtle">
          <Image
            src={post.cover.src}
            alt={post.cover.alt[locale] || post.title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
            priority={priority}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </div>
      ) : (
        <span aria-hidden className="block h-1.5 bg-gold" />
      )}
      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <time dateTime={post.date} className="text-sm text-fg-subtle">
          {formatDate(post.date, locale)}
        </time>
        <h2 className="mt-3 font-display text-xl font-bold leading-snug text-fg transition-colors group-hover:text-primary">
          {post.title}
        </h2>
        {post.excerpt ? (
          <p className="mt-3 line-clamp-3 text-[1.02rem] leading-relaxed text-fg-muted">
            {post.excerpt}
          </p>
        ) : null}
        <p className="mt-auto pt-5 text-sm text-fg-muted">{post.author.name}</p>
        <span className="mt-3 inline-flex items-center gap-2 font-semibold text-primary">
          {locale === "ar" ? "اقرأ المقال" : "Read the article"}
          <LinkArrow locale={locale} />
        </span>
      </div>
    </Link>
  );
}
