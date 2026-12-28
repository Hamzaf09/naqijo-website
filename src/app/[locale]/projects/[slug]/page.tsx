import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { requireLocale, routing } from "@/i18n/routing";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";
import { Link } from "@/i18n/navigation";
import { Container, Section } from "@/ui/container";
import { Display, H2, Lead } from "@/ui/typography";
import { Eyebrow } from "@/components/site/eyebrow";
import { BrandImage } from "@/components/media/brand-image";
import { CtaBand } from "@/components/site/cta-band";
import { Reveal } from "@/components/motion/reveal";
import { getProjectBySlug, getProjectSlugs } from "@/data/projects";

export const dynamicParams = true;
export const revalidate = 300;

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale: requestedLocale, slug } = await params;
  const locale = requireLocale(requestedLocale);
  const p = await getProjectBySlug(slug);
  if (!p) return {};
  const summary = p.shortDescription[locale].trim().replace(/[.،]$/, "");
  const by =
    locale === "ar"
      ? "مشروع من تنفيذ نقي الرابية للمياه والطاقة."
      : "A project by Naqi Al Rabia Water & Energy.";
  return pageMetadata({
    locale,
    path: `/projects/${slug}`,
    title: p.title[locale],
    description: summary.length < 90 ? `${summary}. ${by}` : p.shortDescription[locale],
    ...(p.heroImage?.src
      ? { image: { url: p.heroImage.src, alt: p.heroImage.alt[locale] } }
      : {}),
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale: requestedLocale, slug } = await params;
  const locale = requireLocale(requestedLocale);
  setRequestLocale(locale);
  const p = await getProjectBySlug(slug);
  if (!p) notFound();

  const blocks = [
    { t: locale === "ar" ? "التحدّي" : "The challenge", d: p.challenge[locale] },
    { t: locale === "ar" ? "الحل الهندسي" : "The engineering solution", d: p.solution[locale] },
    { t: locale === "ar" ? "الأثر" : "The outcome", d: p.outcome[locale] },
  ].filter((b) => b.d);

  const breadcrumbLd = breadcrumbSchema(
    [
      { name: locale === "ar" ? "الرئيسية" : "Home", path: "/" },
      { name: locale === "ar" ? "المشاريع" : "Projects", path: "/projects" },
      { name: p.title[locale], path: `/projects/${slug}` },
    ],
    locale,
  );

  return (
    <>
      <JsonLd data={breadcrumbLd} />
      <Section className="pt-16 sm:pt-20">
        <Container>
          <div className="max-w-4xl">
            <Reveal>
              <Eyebrow>{p.category[locale]}</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <Display className="mt-7">{p.title[locale]}</Display>
            </Reveal>
            <Reveal delay={0.1}>
              <Lead className="mt-8 max-w-[52ch]">{p.shortDescription[locale]}</Lead>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="mt-8 flex flex-wrap gap-x-10 gap-y-3 text-sm text-fg-muted">
                {p.location[locale] ? <span>{p.location[locale]}</span> : null}
                {p.year ? <span>{p.year}</span> : null}
                {p.scope.length > 0 ? (
                  <span>{p.scope.map((s) => s[locale]).join(" · ")}</span>
                ) : null}
              </div>
            </Reveal>
          </div>
        </Container>
        {p.heroImage ? (
          <Reveal delay={0.1} className="mt-14">
            <Container>
              <BrandImage
                media={{ src: p.heroImage.src, alt: p.heroImage.alt[locale] }}
                locale={locale}
                ratio="21/9"
                priority
                className="shadow-[var(--shadow-lg)]"
                sizes="(max-width: 1320px) 100vw, 1320px"
              />
            </Container>
          </Reveal>
        ) : null}
      </Section>

      <Section>
        <Container>
          <div className="mx-auto max-w-3xl space-y-14">
            {blocks.map((b) => (
              <Reveal key={b.t} as="div">
                <H2 className="text-[clamp(1.5rem,2.4vw,2rem)]">{b.t}</H2>
                <p className="mt-5 font-text text-[1.2rem] leading-[1.9] text-fg">{b.d}</p>
              </Reveal>
            ))}
            <div className="border-t border-border pt-10">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-primary">
                {locale === "ar" ? "حلولٌ ذات صلة" : "Related solutions"}
              </p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-[1.02rem]">
                <li>
                  <Link href="/services/water" className="font-medium text-primary hover:text-[var(--primary-hover)]">
                    {locale === "ar" ? "حلول المياه ←" : "Water solutions →"}
                  </Link>
                </li>
                <li>
                  <Link href="/products" className="font-medium text-primary hover:text-[var(--primary-hover)]">
                    {locale === "ar" ? "المنتجات ←" : "Products →"}
                  </Link>
                </li>
                <li>
                  <Link href="/consultation" className="font-medium text-primary hover:text-[var(--primary-hover)]">
                    {locale === "ar" ? "استشارة مجانية ←" : "Free consultation →"}
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="text-fg-muted hover:text-fg">
                    {locale === "ar" ? "كل المشاريع ←" : "All projects →"}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow={locale === "ar" ? "لنبدأ" : "Let's begin"}
        title={locale === "ar" ? "لنهندس بيتك القادم." : "Let's engineer your next home."}
        subtitle={locale === "ar" ? "استشارةٌ مجانية وخطةٌ واضحة خلال 48 ساعة." : "A free consultation and a clear plan within 48 hours."}
        locale={locale}
      />
    </>
  );
}
