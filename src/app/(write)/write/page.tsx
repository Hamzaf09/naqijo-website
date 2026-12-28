import Link from "next/link";
import { PenLine } from "lucide-react";
import { mapMedia } from "@/lib/payload/map";
import { formatDate } from "@/lib/format-date";
import { getWriter, SignIn } from "./staff";

export const dynamic = "force-dynamic";

/** All articles, newest first, with one obvious thing to do: write a new one. */
export default async function ArticlesPage() {
  const { payload, user, signedIn } = await getWriter();
  if (!user) return <SignIn signedIn={signedIn} />;

  const { docs } = await payload.find({
    collection: "posts",
    locale: "ar",
    draft: true,
    sort: "-date",
    limit: 200,
    depth: 1,
    user,
    overrideAccess: false,
  });

  return (
    <main className="mx-auto max-w-2xl px-4 py-8 sm:py-12">
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold text-navy">المقالات</h1>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- the admin is a separate root layout */}
        <a href="/admin" className="py-2 font-medium text-naqi-blue">لوحة الإدارة</a>
      </div>

      <Link
        href="/write/new"
        className="mt-7 flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-naqi-blue px-6 text-xl font-bold text-white hover:bg-blue-deep"
      >
        <PenLine className="size-6" aria-hidden />
        اكتب مقالة جديدة
      </Link>

      {docs.length === 0 ? (
        <p className="mt-10 text-center text-lg text-fg-muted">لم تُكتب أي مقالة بعد.</p>
      ) : (
        <ul className="mt-8 space-y-3">
          {docs.map((d) => {
            const cover = mapMedia(d.coverImage);
            const live = d._status === "published";
            return (
              <li key={d.id}>
                <Link
                  href={`/write/${d.id}`}
                  className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-3 hover:border-naqi-blue"
                >
                  {cover ? (
                    // eslint-disable-next-line @next/next/no-img-element -- small staff-only thumbnail
                    <img src={cover.src} alt="" className="size-20 shrink-0 rounded-xl object-cover" />
                  ) : (
                    <span className="size-20 shrink-0 rounded-xl bg-bg-blue" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="line-clamp-2 text-lg font-bold leading-snug">{d.title || "بدون عنوان"}</span>
                    <span className="mt-1.5 flex flex-wrap items-center gap-x-3 text-fg-muted">
                      <span className={live ? "font-semibold text-success" : "font-semibold text-gold-deep"}>
                        {live ? "منشورة" : "غير منشورة"}
                      </span>
                      {formatDate(String(d.date || d.createdAt), "ar")}
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}
