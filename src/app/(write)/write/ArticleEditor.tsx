"use client";

import { useState } from "react";
import { Heading2, Trash2, Type } from "lucide-react";
import {
  EditorFrame, fieldClass, GrowingText, labelClass, PhotoButton, smallButton, useStaffDoc, type SaveAction,
} from "@/components/staff/editor-kit";
import { siteConfig } from "@/config/site";
import { autoExcerpt, blocksToContent, type ArticleBlock } from "@/lib/article-blocks";

export interface EditableArticle {
  id: number;
  title: string;
  excerpt: string;
  author: "founder" | "team";
  cover: { id: number; url: string } | null;
  /** null: the text uses formatting this page cannot show, so it is left alone. */
  blocks: ArticleBlock[] | null;
  published: boolean;
}

type Row = ArticleBlock & { key: number };

let nextKey = 1;
const row = (b: ArticleBlock): Row => ({ ...b, key: nextKey++ });

export function ArticleEditor({ article, canDelete }: { article: EditableArticle | null; canDelete: boolean }) {
  const doc = useStaffDoc({
    collection: "posts", id: article?.id ?? null, published: article?.published ?? false, listHref: "/write",
  });
  const { id, busy, touch, live } = doc;
  const [title, setTitle] = useState(article?.title ?? "");
  const [cover, setCover] = useState(article?.cover ?? null);
  const [author, setAuthor] = useState(article?.author ?? "founder");
  const locked = article !== null && article.blocks === null;
  const [rows, setRows] = useState<Row[]>(() => {
    const blocks = article?.blocks ?? [];
    return (blocks.length ? blocks : [{ type: "text", text: "" } as ArticleBlock]).map(row);
  });
  // A summary someone wrote by hand is kept; an automatic one follows the text.
  const [ownExcerpt] = useState(() =>
    article?.excerpt && article.excerpt !== autoExcerpt(article.blocks ?? []) ? article.excerpt : null,
  );

  const setText = (key: number, text: string) => {
    touch();
    setRows((rs) => rs.map((r) => (r.key === key && r.type !== "image" ? { ...r, text } : r)));
  };
  const add = (b: ArticleBlock) => {
    touch();
    setRows((rs) => [...rs, row(b)]);
  };

  const alt = title.trim() || "صورة المقالة";

  const save = (action: SaveAction) => {
    if (!title.trim()) return doc.fail("اكتب عنوان المقالة أولاً.");
    const content = blocksToContent(rows);
    if (action === "publish" && !locked && !content) return doc.fail("اكتب نص المقالة أولاً.");
    return doc.save(
      action,
      {
        title: title.trim(),
        author,
        coverImage: cover?.id ?? null,
        ...(locked ? {} : { content, excerpt: ownExcerpt ?? autoExcerpt(rows) }),
      },
      { kind: "article" },
    );
  };

  return (
    <EditorFrame
      doc={doc}
      title={title}
      canDelete={canDelete}
      onSave={save}
      livePath={live ? `/ar/${live.kind === "guide" ? "guides" : "blog"}/${live.slug}` : null}
      words={{
        list: "كل المقالات",
        heading: id ? "تعديل المقالة" : "مقالة جديدة",
        publish: "انشر المقالة",
        done: "نُشرت المقالة",
        hide: "أخفِ المقالة من الموقع",
        remove: "احذف المقالة",
      }}
    >
        <label className="block">
          <span className={labelClass}>العنوان</span>
          <input
            value={title}
            onChange={(e) => { touch(); setTitle(e.target.value); }}
            placeholder="مثال: متى أغيّر فلتر المياه؟"
            className={`${fieldClass} text-xl font-semibold`}
          />
        </label>

        <div>
          <span className={labelClass}>صورة المقالة</span>
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element -- staff-only preview of an upload
            <img src={cover.url} alt="صورة المقالة" className="mb-3 aspect-[16/9] w-full rounded-2xl object-cover" />
          ) : null}
          <div className="flex gap-3">
            <PhotoButton
              text={cover ? "غيّر الصورة" : "اختر صورة"}
              busy={busy === "photo"}
              big={!cover}
              onPick={(f) => doc.photo(f, alt, setCover)}
            />
            {cover ? (
              <button type="button" onClick={() => { touch(); setCover(null); }} className="min-h-12 px-3 font-medium text-danger">
                احذف الصورة
              </button>
            ) : null}
          </div>
        </div>

        <div>
          <span className={labelClass}>نص المقالة</span>
          {locked ? (
            <p className="rounded-2xl bg-bg-blue p-5 text-lg leading-relaxed">
              نص هذه المقالة فيه تنسيق خاص، مثل الخط العريض أو القوائم. يمكنك تغيير العنوان والصورة من هنا، والنص من{" "}
              <a href={`/admin/collections/posts/${id}`} className="font-semibold text-naqi-blue underline">المحرر الكامل</a>.
            </p>
          ) : (
            <>
              <div className="space-y-4">
                {rows.map((r, i) => (
                  <div key={r.key} className="relative">
                    {r.type === "image" ? (
                      // eslint-disable-next-line @next/next/no-img-element -- staff-only preview of an upload
                      <img src={r.url} alt="صورة داخل المقالة" className="w-full rounded-2xl" />
                    ) : (
                      <GrowingText
                        value={r.text}
                        onChange={(t) => setText(r.key, t)}
                        heading={r.type === "heading"}
                        label={r.type === "heading" ? "عنوان فرعي" : "نص المقالة"}
                        rows={r.type === "heading" ? 1 : i === 0 ? 9 : 4}
                        placeholder={r.type === "heading" ? "العنوان الفرعي" : i === 0 ? "اكتب هنا، أو الصق النص من الواتساب أو الوورد." : "أكمل الكتابة هنا"}
                      />
                    )}
                    {rows.length > 1 ? (
                      <button
                        type="button"
                        onClick={() => { touch(); setRows((rs) => rs.filter((x) => x.key !== r.key)); }}
                        className="mt-1 inline-flex min-h-10 items-center gap-1.5 px-2 text-fg-muted hover:text-danger"
                      >
                        <Trash2 className="size-4" aria-hidden />
                        {r.type === "image" ? "احذف الصورة" : r.type === "heading" ? "احذف العنوان الفرعي" : "احذف هذا النص"}
                      </button>
                    ) : null}
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                <PhotoButton
                  text="أضف صورة"
                  busy={busy === "photo"}
                  onPick={(f) =>
                    doc.photo(f, alt, (p) => setRows((rs) => [...rs, row({ type: "image", mediaId: p.id, url: p.url }), row({ type: "text", text: "" })]))
                  }
                />
                <button type="button" onClick={() => { add({ type: "heading", text: "" }); add({ type: "text", text: "" }); }} className={smallButton}>
                  <Heading2 className="size-5 text-naqi-blue" aria-hidden />
                  أضف عنواناً فرعياً
                </button>
                {rows[rows.length - 1]?.type !== "text" ? (
                  <button type="button" onClick={() => add({ type: "text", text: "" })} className={smallButton}>
                    <Type className="size-5 text-naqi-blue" aria-hidden />
                    أضف نصاً
                  </button>
                ) : null}
              </div>
            </>
          )}
        </div>

        <fieldset>
          <legend className={labelClass}>باسم من تُنشر؟</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {([["founder", siteConfig.founder.name.ar], ["team", "فريق نقي الرابية"]] as const).map(([value, name]) => (
              <label key={value} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border border-border-strong bg-surface px-4 text-lg font-medium has-checked:border-naqi-blue has-checked:bg-bg-blue">
                <input type="radio" name="author" checked={author === value} onChange={() => { touch(); setAuthor(value); }} className="size-5 accent-[var(--naqi-blue)]" />
                {name}
              </label>
            ))}
          </div>
        </fieldset>
    </EditorFrame>
  );
}
