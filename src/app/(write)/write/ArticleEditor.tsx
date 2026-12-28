"use client";

/* eslint-disable @next/next/no-html-link-for-pages -- full page loads on purpose: leaving with unsaved text must trigger the browser warning */

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Check, Heading2, ImagePlus, Loader2, Trash2, Type } from "lucide-react";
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
  path: string;
}

type Row = ArticleBlock & { key: number };
type Action = "publish" | "draft" | "hide" | "delete";

let nextKey = 1;
const row = (b: ArticleBlock): Row => ({ ...b, key: nextKey++ });

/** Error text for the writer; the typed text always stays on the page. */
async function check(res: Response): Promise<Response> {
  if (res.ok) return res;
  if (res.status === 401 || res.status === 403) {
    throw new Error("انتهى تسجيل الدخول. سجّل الدخول من نافذة أخرى ثم اضغط الزر مرة ثانية، وما كتبته باقٍ هنا.");
  }
  throw new Error("لم يتم الحفظ. تأكد من الإنترنت وجرّب مرة ثانية، وما كتبته باقٍ هنا.");
}

/** Phone photos are large: shrink them here so the upload is quick and always accepted. */
async function shrink(file: File): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const scale = Math.min(1, 2000 / Math.max(img.naturalWidth, img.naturalHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.naturalWidth * scale);
    canvas.height = Math.round(img.naturalHeight * scale);
    const ctx = canvas.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, "image/jpeg", 0.88));
    if (!blob) throw new Error();
    return blob;
  } catch {
    throw new Error("لم نتمكن من فتح هذه الصورة. جرّب صورة أخرى.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function uploadPhoto(file: File, alt: string) {
  const data = new FormData();
  data.append("file", await shrink(file), `article-${Date.now()}.jpg`);
  data.append("_payload", JSON.stringify({ alt }));
  const res = await check(await fetch("/api/media?locale=ar", { method: "POST", body: data }));
  const { doc } = await res.json();
  return { id: Number(doc.id), url: String(doc.url) };
}

const field = "w-full rounded-2xl border border-border-strong bg-surface px-4 py-3.5 outline-none focus:border-naqi-blue";
const label = "mb-2.5 block text-xl font-bold text-navy";

export function ArticleEditor({ article, canDelete }: { article: EditableArticle | null; canDelete: boolean }) {
  const [id, setId] = useState(article?.id ?? null);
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
  const [published, setPublished] = useState(article?.published ?? false);
  const [busy, setBusy] = useState<Action | "photo" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [live, setLive] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const dirty = useRef(false);
  const errorRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);
  useEffect(() => {
    if (error) errorRef.current?.scrollIntoView({ block: "center" });
  }, [error]);

  const touch = () => {
    dirty.current = true;
    setSaved(false);
  };
  const setText = (key: number, text: string) => {
    touch();
    setRows((rs) => rs.map((r) => (r.key === key && r.type !== "image" ? { ...r, text } : r)));
  };
  const add = (b: ArticleBlock) => {
    touch();
    setRows((rs) => [...rs, row(b)]);
  };

  const photo = async (file: File | undefined, apply: (p: { id: number; url: string }) => void) => {
    if (!file) return;
    setBusy("photo");
    setError(null);
    try {
      apply(await uploadPhoto(file, title.trim() || "صورة المقالة"));
      touch();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const save = async (action: Exclude<Action, "delete">) => {
    if (!title.trim()) return setError("اكتب عنوان المقالة أولاً.");
    const content = blocksToContent(rows);
    if (action === "publish" && !locked && !content) return setError("اكتب نص المقالة أولاً.");
    setBusy(action);
    setError(null);
    try {
      const body = {
        title: title.trim(),
        author,
        coverImage: cover?.id ?? null,
        ...(locked ? {} : { content, excerpt: ownExcerpt ?? autoExcerpt(rows) }),
        _status: action === "publish" ? "published" : "draft",
      };
      // `draft=true` keeps a live article as it is; hiding must change the live one.
      const query = `locale=ar&depth=0${action === "draft" ? "&draft=true" : ""}`;
      const res = await check(
        await fetch(id ? `/api/posts/${id}?${query}` : `/api/posts?${query}`, {
          method: id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(id ? body : { ...body, kind: "article" }),
        }),
      );
      const { doc } = await res.json();
      dirty.current = false;
      if (!id) {
        setId(doc.id);
        window.history.replaceState(null, "", `/write/${doc.id}`);
      }
      setPublished(action === "publish");
      if (action === "publish") {
        setLive(`/ar/${doc.kind === "guide" ? "guides" : "blog"}/${doc.slug}`);
        window.scrollTo({ top: 0 });
      } else setSaved(true);
    } catch (e) {
      setError(e instanceof TypeError ? "لا يوجد اتصال بالإنترنت. ما كتبته باقٍ هنا." : (e as Error).message);
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    setBusy("delete");
    try {
      await check(await fetch(`/api/posts/${id}`, { method: "DELETE" }));
      dirty.current = false;
      window.location.assign("/write");
    } catch (e) {
      setError((e as Error).message);
      setBusy(null);
    }
  };

  if (live) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-naqi-blue text-white">
          <Check className="size-10" aria-hidden />
        </span>
        <h1 className="mt-2 text-3xl font-bold text-navy">نُشرت المقالة</h1>
        <p className="text-lg text-fg-muted">{title}</p>
        <a href={live} target="_blank" rel="noreferrer" className="mt-4 flex min-h-14 w-full items-center justify-center rounded-2xl bg-naqi-blue text-lg font-bold text-white hover:bg-blue-deep">
          شاهدها في الموقع
        </a>
        <button type="button" onClick={() => setLive(null)} className="min-h-14 w-full rounded-2xl border border-border-strong bg-surface text-lg font-semibold">
          عدّل عليها
        </button>
        <a href="/write" className="py-3 text-lg font-medium text-naqi-blue">كل المقالات</a>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 pb-40 pt-6 sm:pt-10">
      <a href="/write" className="inline-flex items-center gap-2 py-2 font-medium text-naqi-blue">
        <ArrowRight className="size-5" aria-hidden />
        كل المقالات
      </a>
      <h1 className="mt-3 text-3xl font-bold text-navy">{id ? "تعديل المقالة" : "مقالة جديدة"}</h1>

      <div className="mt-8 space-y-9">
        <label className="block">
          <span className={label}>العنوان</span>
          <input
            value={title}
            onChange={(e) => { touch(); setTitle(e.target.value); }}
            placeholder="مثال: متى أغيّر فلتر المياه؟"
            className={`${field} text-xl font-semibold`}
          />
        </label>

        <div>
          <span className={label}>صورة المقالة</span>
          {cover ? (
            // eslint-disable-next-line @next/next/no-img-element -- staff-only preview of an upload
            <img src={cover.url} alt="صورة المقالة" className="mb-3 aspect-[16/9] w-full rounded-2xl object-cover" />
          ) : null}
          <div className="flex gap-3">
            <PhotoButton
              text={cover ? "غيّر الصورة" : "اختر صورة"}
              busy={busy === "photo"}
              big={!cover}
              onPick={(f) => photo(f, setCover)}
            />
            {cover ? (
              <button type="button" onClick={() => { touch(); setCover(null); }} className="min-h-12 px-3 font-medium text-danger">
                احذف الصورة
              </button>
            ) : null}
          </div>
        </div>

        <div>
          <span className={label}>نص المقالة</span>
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
                        first={i === 0}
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
                    photo(f, (p) => setRows((rs) => [...rs, row({ type: "image", mediaId: p.id, url: p.url }), row({ type: "text", text: "" })]))
                  }
                />
                <button type="button" onClick={() => { add({ type: "heading", text: "" }); add({ type: "text", text: "" }); }} className={small}>
                  <Heading2 className="size-5 text-naqi-blue" aria-hidden />
                  أضف عنواناً فرعياً
                </button>
                {rows[rows.length - 1]?.type !== "text" ? (
                  <button type="button" onClick={() => add({ type: "text", text: "" })} className={small}>
                    <Type className="size-5 text-naqi-blue" aria-hidden />
                    أضف نصاً
                  </button>
                ) : null}
              </div>
            </>
          )}
        </div>

        <fieldset>
          <legend className={label}>باسم من تُنشر؟</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {([["founder", siteConfig.founder.name.ar], ["team", "فريق نقي الرابية"]] as const).map(([value, name]) => (
              <label key={value} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border border-border-strong bg-surface px-4 text-lg font-medium has-checked:border-naqi-blue has-checked:bg-bg-blue">
                <input type="radio" name="author" checked={author === value} onChange={() => { touch(); setAuthor(value); }} className="size-5 accent-[var(--naqi-blue)]" />
                {name}
              </label>
            ))}
          </div>
        </fieldset>

        {error ? (
          <p ref={errorRef} role="alert" className="rounded-2xl border border-danger bg-surface p-4 text-lg font-medium text-danger">
            {error}
          </p>
        ) : null}

        {id && (published || canDelete) ? (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5">
            {published ? (
              <button type="button" disabled={busy !== null} onClick={() => save("hide")} className="min-h-12 font-medium text-fg-muted">
                أخفِ المقالة من الموقع
              </button>
            ) : null}
            {canDelete ? (
              confirmDelete ? (
                <span className="flex flex-wrap items-center gap-4">
                  <span className="font-medium">تُحذف نهائياً ولا يمكن استرجاعها.</span>
                  <button type="button" disabled={busy !== null} onClick={remove} className="min-h-12 rounded-xl bg-danger px-5 font-bold text-white">نعم، احذفها</button>
                  <button type="button" onClick={() => setConfirmDelete(false)} className="min-h-12 px-2 font-medium">تراجع</button>
                </span>
              ) : (
                <button type="button" onClick={() => setConfirmDelete(true)} className="min-h-12 font-medium text-danger">احذف المقالة</button>
              )
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="fixed inset-x-0 bottom-0 border-t border-border bg-surface">
        <div className="mx-auto flex max-w-2xl items-center gap-3 px-4 py-3.5">
          <button
            type="button"
            disabled={busy !== null}
            onClick={() => save("publish")}
            className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-naqi-blue text-xl font-bold text-white hover:bg-blue-deep disabled:opacity-60"
          >
            {busy === "publish" ? <Loader2 className="size-6 animate-spin" aria-hidden /> : null}
            {published ? "احفظ التعديل" : "انشر المقالة"}
          </button>
          {!published ? (
            <button type="button" disabled={busy !== null} onClick={() => save("draft")} className="min-h-14 rounded-2xl border border-border-strong px-4 text-lg font-semibold disabled:opacity-60">
              {saved ? "تم الحفظ" : "احفظها لوقت لاحق"}
            </button>
          ) : null}
        </div>
      </div>
    </main>
  );
}

const small =
  "inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-border-strong bg-surface px-4 font-semibold hover:border-naqi-blue";

function PhotoButton({ text, busy, big, onPick }: { text: string; busy: boolean; big?: boolean; onPick: (f: File | undefined) => void }) {
  const Icon = busy ? Loader2 : ImagePlus;
  return (
    <label
      className={
        big
          ? "flex min-h-36 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border-strong bg-surface text-lg font-semibold hover:border-naqi-blue"
          : small
      }
    >
      <Icon className={`${big ? "size-8" : "size-5"} text-naqi-blue ${busy ? "animate-spin" : ""}`} aria-hidden />
      {busy ? "يتم رفع الصورة…" : text}
      <input
        type="file"
        accept="image/*"
        className="sr-only"
        disabled={busy}
        onChange={(e) => {
          onPick(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </label>
  );
}

/** A text box that grows with its text, so the writer never scrolls inside it. */
function GrowingText({ value, onChange, heading, label: name, first }: { value: string; onChange: (t: string) => void; heading: boolean; label: string; first: boolean }) {
  const ref = useRef<HTMLTextAreaElement>(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [value]);
  return (
    <textarea
      ref={ref}
      aria-label={name}
      value={value}
      rows={heading ? 1 : first ? 9 : 4}
      onChange={(e) => onChange(e.target.value)}
      placeholder={heading ? "العنوان الفرعي" : first ? "اكتب هنا، أو الصق النص من الواتساب أو الوورد." : "أكمل الكتابة هنا"}
      className={`${field} block resize-none overflow-hidden ${heading ? "text-xl font-bold" : "text-lg leading-[1.9]"}`}
    />
  );
}
