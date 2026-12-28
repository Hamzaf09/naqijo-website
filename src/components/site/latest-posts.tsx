import { Link } from "@/i18n/navigation";
import { Container, Section } from "@/ui/container";
import { H2 } from "@/ui/typography";
import { buttonVariants } from "@/ui/button";
import { Eyebrow } from "@/components/site/eyebrow";
import { PostCard } from "@/components/site/post-card";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { getPosts } from "@/data/posts";
import type { Locale } from "@/i18n/routing";

const dict = {
  ar: { eyebrow: "المدونة", title: "أحدث المقالات", all: "كل المقالات" },
  en: { eyebrow: "Blog", title: "Latest articles", all: "All articles" },
} as const;

/** Newest three articles; renders nothing until the first one is published. */
export async function LatestPosts({ locale }: { locale: Locale }) {
  const posts = (await getPosts("article", locale)).slice(0, 3);
  if (posts.length === 0) return null;
  const d = dict[locale];

  return (
    <Section>
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>{d.eyebrow}</Eyebrow>
            <H2 className="mt-6">{d.title}</H2>
          </div>
          <Link href="/blog" className={buttonVariants({ variant: "outline", size: "md" })}>
            {d.all}
          </Link>
        </div>
        <RevealGroup className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <Reveal key={p.slug} as="div">
              <PostCard post={p} locale={locale} />
            </Reveal>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
