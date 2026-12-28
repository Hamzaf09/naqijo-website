import React from "react";
import type { ServerProps } from "payload";
import { isInboxRole } from "../../access/roles";

/**
 * Admin dashboard home — rendered above the collection cards so editors land
 * on an overview, not a bare collection list. Server component: it queries
 * counts + recent activity through the Payload local API.
 */

const CONTENT = [
  { slug: "products", ar: "المنتجات", en: "Products" },
  { slug: "posts", ar: "المقالات والأدلة", en: "Articles & guides" },
  { slug: "services", ar: "الخدمات", en: "Services" },
  { slug: "projects", ar: "المشاريع", en: "Projects" },
  { slug: "testimonials", ar: "آراء العملاء", en: "Testimonials" },
  { slug: "faqs", ar: "الأسئلة الشائعة", en: "FAQs" },
] as const;

const QUICK_ACTIONS = [
  { href: "/write/new", ar: "اكتب مقالة", en: "Write an article" },
  { href: "/write/products/new", ar: "أضف منتجاً", en: "Add a product" },
  { href: "/admin/collections/projects/create", ar: "أضف مشروعاً", en: "Add a project" },
  { href: "/admin/collections/testimonials/create", ar: "أضف رأي عميل", en: "Add a testimonial" },
] as const;

type Lang = "ar" | "en";

type RecentDoc = {
  id: number | string;
  collection: string;
  label: string;
  title: string;
  updatedAt: string;
};

/* Articles and products open in the simple staff pages; everything else in the admin forms. */
const SIMPLE: Record<string, string> = { posts: "/write", products: "/write/products" };
const listHref = (slug: string) => SIMPLE[slug] ?? `/admin/collections/${slug}`;
const docHref = (d: RecentDoc) => `${listHref(d.collection)}/${d.id}`;

const titleOf = (doc: Record<string, unknown>): string => {
  for (const key of ["name", "title", "customerName", "question", "filename"]) {
    const v = doc[key];
    if (typeof v === "string" && v.trim()) return v;
  }
  return `#${doc.id}`;
};

const fmtDate = (iso: string, lang: Lang): string =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-JO-u-nu-latn" : "en", {
    timeZone: "Asia/Amman",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));

/* Shared styles (inline — the admin ships no extra CSS file). */
const card: React.CSSProperties = {
  background: "var(--theme-elevation-50)",
  border: "1px solid var(--theme-elevation-150)",
  borderRadius: "8px",
  padding: "1.25rem",
};
const h2: React.CSSProperties = {
  margin: "0 0 0.75rem",
  fontSize: "0.8rem",
  fontWeight: 600,
  color: "var(--theme-elevation-500)",
};
const listLink: React.CSSProperties = {
  color: "var(--theme-text)",
  textDecoration: "none",
  display: "flex",
  justifyContent: "space-between",
  gap: "1rem",
  padding: "0.4rem 0",
  borderBottom: "1px solid var(--theme-elevation-100)",
  fontSize: "0.9rem",
};
const muted: React.CSSProperties = {
  color: "var(--theme-elevation-500)",
  whiteSpace: "nowrap",
  fontSize: "0.8rem",
};

/* Plain <a>: the admin is a separate root layout, so a full page load is correct. */
/* eslint-disable @next/next/no-html-link-for-pages */
export async function BeforeDashboard(props: ServerProps) {
  const { payload, user, i18n } = props;
  const lang: Lang = i18n?.language === "en" ? "en" : "ar";
  const t = (ar: string, en: string) => (lang === "ar" ? ar : en);
  const canSeeRequests = isInboxRole(user as Parameters<typeof isInboxRole>[0]);

  // Customer details: queried only for roles allowed to open them.
  const requests = canSeeRequests
    ? await payload
        .find({
          collection: "contact-requests",
          where: { state: { equals: "new" } },
          sort: "-createdAt",
          limit: 5,
          depth: 0,
        })
        .catch(() => null)
    : null;

  const counts: Record<string, number> = {};
  await Promise.all(
    CONTENT.map((c) => c.slug).map(async (slug) => {
      try {
        const res = await payload.count({ collection: slug });
        counts[slug] = res.totalDocs;
      } catch {
        counts[slug] = 0;
      }
    }),
  );

  const recentOf = async (slug: string, label: string, limit: number): Promise<RecentDoc[]> => {
    try {
      const res = await payload.find({
        collection: slug as "products",
        locale: "ar",
        sort: "-updatedAt",
        limit,
        depth: 0,
      });
      return (res.docs as unknown as Record<string, unknown>[]).map((doc) => ({
        id: doc.id as number,
        collection: slug,
        label,
        title: titleOf(doc),
        updatedAt: String(doc.updatedAt ?? ""),
      }));
    } catch {
      return [];
    }
  };

  const [latestProducts, latestProjects, latestPosts, ...restRecents] = await Promise.all([
    recentOf("products", t("منتج", "Product"), 4),
    recentOf("projects", t("مشروع", "Project"), 4),
    recentOf("posts", t("مقال", "Article"), 4),
    recentOf("services", t("خدمة", "Service"), 3),
    recentOf("testimonials", t("رأي عميل", "Testimonial"), 3),
    recentOf("faqs", t("سؤال", "FAQ"), 3),
  ]);

  // "Recent updates": everything merged, newest first.
  const recentUpdates = [...latestProducts, ...latestProjects, ...latestPosts, ...restRecents.flat()]
    .filter((d) => d.updatedAt)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 8);

  const latestLists: { heading: string; items: RecentDoc[] }[] = [
    { heading: t("أحدث المنتجات", "Latest products"), items: latestProducts },
    { heading: t("أحدث المشاريع", "Latest projects"), items: latestProjects },
    { heading: t("أحدث المقالات", "Latest articles"), items: latestPosts },
  ];

  return (
    <div style={{ marginBottom: "2.5rem", display: "grid", gap: "1.25rem" }}>
      {/* Greeting + system status */}
      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", justifyContent: "space-between", gap: "0.5rem" }}>
        <h1 style={{ margin: 0, fontSize: "1.6rem" }}>
          {`${t("أهلاً", "Welcome")}${user?.name ? ` ${user.name}` : ""}`}
        </h1>
        <a href="/" target="_blank" rel="noreferrer" style={{ color: "var(--theme-text)" }}>
          {t("افتح الموقع", "Open the website")}
        </a>
      </div>

      {/* New website requests — the one thing here that needs action */}
      {requests ? (
        <div style={card}>
          <h2 style={h2}>{`${t("طلبات جديدة من الموقع", "New website requests")} (${requests.totalDocs})`}</h2>
          {requests.docs.length === 0 ? (
            <p style={{ ...muted, margin: 0 }}>{t("لا طلبات جديدة.", "No new requests.")}</p>
          ) : (
            requests.docs.map((r) => (
              <a key={r.id} href={`/admin/collections/contact-requests/${r.id}`} style={listLink}>
                <span>
                  {r.name} · <bdi dir="ltr">{r.phone}</bdi>
                </span>
                <span style={muted}>{fmtDate(r.createdAt, lang)}</span>
              </a>
            ))
          )}
        </div>
      ) : null}

      {/* Stat tiles */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: "0.75rem" }}>
        {CONTENT.map((c) => (
          <a
            key={c.slug}
            href={listHref(c.slug)}
            style={{ ...card, textDecoration: "none", color: "var(--theme-text)" }}
          >
            <div style={{ fontSize: "1.9rem", fontWeight: 700, lineHeight: 1 }}>
              {counts[c.slug] ?? 0}
            </div>
            <div style={{ ...muted, marginTop: "0.4rem" }}>{c[lang]}</div>
          </a>
        ))}
      </div>

      {/* Quick actions */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
        {QUICK_ACTIONS.map((a) => (
          <a
            key={a.href}
            href={a.href}
            style={{
              background: "var(--theme-elevation-800)",
              color: "var(--theme-elevation-0)",
              borderRadius: "6px",
              padding: "0.55rem 1rem",
              fontSize: "0.85rem",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            {a[lang]}
          </a>
        ))}
      </div>

      {/* Latest lists + recent activity */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.25rem" }}>
        {latestLists.map((list) => (
          <div key={list.heading} style={card}>
            <h2 style={h2}>{list.heading}</h2>
            {list.items.length === 0 ? (
              <p style={{ ...muted, margin: 0 }}>{t("لا شيء بعد.", "Nothing yet.")}</p>
            ) : (
              list.items.map((d) => (
                <a key={`${d.collection}-${d.id}`} href={docHref(d)} style={listLink}>
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{d.title}</span>
                  <span style={muted}>{fmtDate(d.updatedAt, lang)}</span>
                </a>
              ))
            )}
          </div>
        ))}

        <div style={card}>
          <h2 style={h2}>{t("آخر التعديلات", "Recent activity")}</h2>
          {recentUpdates.map((d) => (
            <a key={`${d.collection}-${d.id}-r`} href={docHref(d)} style={listLink}>
              <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                <span style={{ ...muted, marginInlineEnd: "0.4rem" }}>{d.label}</span>
                {d.title}
              </span>
              <span style={muted}>{fmtDate(d.updatedAt, lang)}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
