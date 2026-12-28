import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { requireLocale } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { Container, Section } from "@/ui/container";
import { PageHero } from "@/components/site/page-hero";
import { Breadcrumbs } from "@/components/site/breadcrumbs";
import { CtaBand } from "@/components/site/cta-band";
import { PostCard } from "@/components/site/post-card";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { getPosts } from "@/data/posts";

export const revalidate = 300;

const content = {
  ar: {
    label: "المدونة",
    metaTitle: "مدونة المياه والطاقة والعناية بالبيت",
    home: "الرئيسية",
    title: "مدونة نقي الرابية",
    lead: "مقالات بقلم مؤسس الشركة وفريقها عن المياه والطاقة والعناية بالبيت.",
    description: "مقالات من نقي الرابية بقلم مؤسس الشركة وفريقها عن المياه والطاقة والعناية بالبيت في الأردن.",
    empty: "أول مقال قريباً.",
    ctaEyebrow: "عندك سؤال؟",
    ctaTitle: "دع مهندساً يجيب عن أسئلتك.",
    ctaSub: "احجز استشارة مجانية ونبدأ بفحص جودة مياهك.",
  },
  en: {
    label: "Blog",
    metaTitle: "Water, Energy & Home Care Blog",
    home: "Home",
    title: "The NaqiJo blog",
    lead: "Articles by our founder and team on water, energy and caring for your home.",
    description: "Articles by the Naqi Al Rabia founder and team on water, energy and home care in Jordan.",
    empty: "The first article is coming soon.",
    ctaEyebrow: "Have a question?",
    ctaTitle: "Let an engineer answer your questions.",
    ctaSub: "Book a free consultation and we'll start by assessing your water quality.",
  },
} as const;

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const c = content[locale];
  const metadata = pageMetadata({ locale, path: "/blog", title: c.metaTitle, description: c.description });
  // An empty page has nothing to offer a searcher; it opens up with the first article.
  const posts = await getPosts("article", locale);
  return posts.length > 0 ? metadata : { ...metadata, robots: { index: false, follow: true } };
}

export default async function BlogPage({ params }: Props) {
  const locale = requireLocale((await params).locale);
  setRequestLocale(locale);
  const c = content[locale];
  const posts = await getPosts("article", locale);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(
          [
            { name: c.home, path: "/" },
            { name: c.label, path: "/blog" },
          ],
          locale,
        )}
      />
      <section className="pt-10 sm:pt-14">
        <Container>
          <Breadcrumbs items={[{ label: c.home, href: "/" }, { label: c.label }]} />
        </Container>
      </section>
      <PageHero eyebrow={c.label} title={c.title} lead={c.lead} locale={locale} />
      <Section>
        <Container>
          {posts.length > 0 ? (
            <RevealGroup className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((p, i) => (
                <Reveal key={p.slug} as="div">
                  <PostCard post={p} locale={locale} priority={i < 3} />
                </Reveal>
              ))}
            </RevealGroup>
          ) : (
            <p className="text-lg text-fg-muted">{c.empty}</p>
          )}
        </Container>
      </Section>
      <CtaBand eyebrow={c.ctaEyebrow} title={c.ctaTitle} subtitle={c.ctaSub} locale={locale} />
    </>
  );
}
