"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Check, ImagePlus, Loader2 } from "lucide-react";

/**
 * Shared parts of the simple staff pages (/write): one-screen forms for people
 * who do not work with a CMS. Saving goes through Payload's REST API with the
 * signed-in user's own permissions.
 */
export type SaveAction = "publish" | "draft" | "hide";
export interface Photo {
  id: number;
  url: string;
}

export const fieldClass =
  "w-full rounded-2xl border border-border-strong bg-surface px-4 py-3.5 outline-none focus:border-naqi-blue";
export const labelClass = "mb-2.5 block text-xl font-bold text-navy";
export const smallButton =
  "inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-xl border border-border-strong bg-surface px-4 font-semibold hover:border-naqi-blue";

/** Error text for the writer; what they typed always stays on the page. */
export async function checkResponse(res: Response): Promise<Response> {
  if (res.ok) return res;
  if (res.status === 401 || res.status === 403) {
    throw new Error("انتهى تسجيل الدخول. سجّل الدخول من نافذة أخرى ثم اضغط الزر مرة ثانية، وما كتبته باقٍ هنا.");
  }
  throw new Error("لم يتم الحفظ. تأكد من الإنترنت وجرّب مرة ثانية، وما كتبته باقٍ هنا.");
}
export const messageOf = (e: unknown) =>
  e instanceof TypeError ? "لا يوجد اتصال بالإنترنت. ما كتبته باقٍ هنا." : (e as Error).message;

/** Largest file sent as is; the host refuses request bodies over 4.5 MB. */
const MAX_BYTES = 4_000_000;

/**
 * Phone photos are large: shrink them here so the upload is quick and always
 * accepted. PNG/WebP files keep their transparent background.
 */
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
    const encode = (type: string) => new Promise<Blob | null>((ok) => canvas.toBlob(ok, type, 0.88));
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    if (file.type === "image/png" || file.type === "image/webp") {
      // Browsers without a WebP encoder return a PNG here, which is fine too.
      const blob = await encode("image/webp");
      if (blob && blob.size <= MAX_BYTES) return blob;
    }
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const blob = await encode("image/jpeg");
    if (!blob) throw new Error();
    return blob;
  } catch {
    throw new Error("لم نتمكن من فتح هذه الصورة. جرّب صورة أخرى.");
  } finally {
    URL.revokeObjectURL(url);
  }
}

async function uploadPhoto(file: File, name: string, alt: string): Promise<Photo> {
  const blob = await shrink(file);
  const data = new FormData();
  data.append("file", blob, `${name}-${Date.now()}.${blob.type.split("/")[1].replace("jpeg", "jpg")}`);
  data.append("_payload", JSON.stringify({ alt }));
  const res = await checkResponse(await fetch("/api/media?locale=ar", { method: "POST", body: data }));
  const { doc } = await res.json();
  return { id: Number(doc.id), url: String(doc.url) };
}

/** Saving, hiding, deleting and photo uploads for one document. */
export function useStaffDoc(opts: {
  collection: "posts" | "products";
  id: number | null;
  published: boolean;
  /** Where the list of these documents lives, e.g. /write/products. */
  listHref: string;
}) {
  const { collection, listHref } = opts;
  const [id, setId] = useState(opts.id);
  const [published, setPublished] = useState(opts.published);
  const [busy, setBusy] = useState<SaveAction | "delete" | "photo" | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  /** The document as saved, right after publishing; null while editing. */
  const [live, setLive] = useState<{ slug: string; kind?: string } | null>(null);
  const dirty = useRef(false);

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty.current) e.preventDefault();
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, []);

  const touch = useCallback(() => {
    dirty.current = true;
    setSaved(false);
  }, []);

  const photo = async (file: File | undefined, alt: string, apply: (p: Photo) => void) => {
    if (!file) return;
    setBusy("photo");
    setError(null);
    try {
      apply(await uploadPhoto(file, collection === "posts" ? "article" : "product", alt));
      touch();
    } catch (e) {
      setError(messageOf(e));
    } finally {
      setBusy(null);
    }
  };

  /** `onCreate` holds values only a new document needs. */
  const save = async (action: SaveAction, body: object, onCreate: object = {}) => {
    setBusy(action);
    setError(null);
    try {
      // `draft=true` keeps a live document as it is; hiding must change the live one.
      const query = `locale=ar&depth=0${action === "draft" ? "&draft=true" : ""}`;
      const res = await checkResponse(
        await fetch(id ? `/api/${collection}/${id}?${query}` : `/api/${collection}?${query}`, {
          method: id ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...(id ? {} : onCreate),
            ...body,
            _status: action === "publish" ? "published" : "draft",
          }),
        }),
      );
      const { doc } = await res.json();
      dirty.current = false;
      if (!id) {
        setId(doc.id);
        window.history.replaceState(null, "", `${listHref}/${doc.id}`);
      }
      setPublished(action === "publish");
      if (action === "publish") {
        setLive(doc);
        window.scrollTo({ top: 0 });
      } else setSaved(true);
    } catch (e) {
      setError(messageOf(e));
    } finally {
      setBusy(null);
    }
  };

  const remove = async () => {
    setBusy("delete");
    try {
      await checkResponse(await fetch(`/api/${collection}/${id}`, { method: "DELETE" }));
      dirty.current = false;
      window.location.assign(listHref);
    } catch (e) {
      setError(messageOf(e));
      setBusy(null);
    }
  };

  return {
    id, published, busy, error, saved, live, listHref,
    fail: setError, touch, photo, save, remove, editAgain: () => setLive(null),
  };
}

export interface EditorWords {
  list: string; // كل المقالات
  heading: string;
  publish: string;
  done: string;
  hide: string;
  remove: string;
}

/** Page around a form: way back, error message, hide/delete, and the publish bar. */
export function EditorFrame({ doc, words, title, livePath, canDelete, onSave, children }: {
  doc: ReturnType<typeof useStaffDoc>;
  words: EditorWords;
  title: string;
  livePath: string | null;
  canDelete: boolean;
  onSave: (action: SaveAction) => void;
  children: React.ReactNode;
}) {
  const { id, published, busy, error, saved, listHref } = doc;
  const [confirmDelete, setConfirmDelete] = useState(false);
  const errorRef = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    if (error) errorRef.current?.scrollIntoView({ block: "center" });
  }, [error]);

  if (livePath) {
    return (
      <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-4 p-6 text-center">
        <span className="grid size-20 place-items-center rounded-full bg-naqi-blue text-white">
          <Check className="size-10" aria-hidden />
        </span>
        <h1 className="mt-2 text-3xl font-bold text-navy">{words.done}</h1>
        <p className="text-lg text-fg-muted">{title}</p>
        <a href={livePath} target="_blank" rel="noreferrer" className="mt-4 flex min-h-14 w-full items-center justify-center rounded-2xl bg-naqi-blue text-lg font-bold text-white hover:bg-blue-deep">
          شاهدها في الموقع
        </a>
        <button type="button" onClick={() => doc.editAgain()} className="min-h-14 w-full rounded-2xl border border-border-strong bg-surface text-lg font-semibold">
          أكمل التعديل
        </button>
        <a href={listHref} className="py-3 text-lg font-medium text-naqi-blue">{words.list}</a>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-4 pb-40 pt-6 sm:pt-10">
      <a href={listHref} className="inline-flex items-center gap-2 py-2 font-medium text-naqi-blue">
        <ArrowRight className="size-5" aria-hidden />
        {words.list}
      </a>
      <h1 className="mt-3 text-3xl font-bold text-navy">{words.heading}</h1>

      <div className="mt-8 space-y-9">
        {children}

        {error ? (
          <p ref={errorRef} role="alert" className="rounded-2xl border border-danger bg-surface p-4 text-lg font-medium text-danger">
            {error}
          </p>
        ) : null}

        {id && (published || canDelete) ? (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-border pt-5">
            {published ? (
              <button type="button" disabled={busy !== null} onClick={() => onSave("hide")} className={smallButton}>
                {words.hide}
              </button>
            ) : null}
            {canDelete ? (
              confirmDelete ? (
                <span className="flex flex-wrap items-center gap-4">
                  <span className="font-medium">الحذف نهائي ولا يمكن التراجع عنه.</span>
                  <button type="button" disabled={busy !== null} onClick={doc.remove} className="min-h-12 rounded-xl bg-danger px-5 font-bold text-white">نعم، احذف</button>
                  <button type="button" onClick={() => setConfirmDelete(false)} className="min-h-12 px-2 font-medium">تراجع</button>
                </span>
              ) : (
                <button type="button" onClick={() => setConfirmDelete(true)} className="min-h-12 font-medium text-danger">{words.remove}</button>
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
            onClick={() => onSave("publish")}
            className="flex min-h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-naqi-blue text-xl font-bold text-white hover:bg-blue-deep disabled:opacity-60"
          >
            {busy === "publish" ? <Loader2 className="size-6 animate-spin" aria-hidden /> : null}
            {published ? "احفظ التعديل" : words.publish}
          </button>
          {!published ? (
            <button type="button" disabled={busy !== null} onClick={() => onSave("draft")} className="min-h-14 rounded-2xl border border-border-strong px-4 text-lg font-semibold disabled:opacity-60">
              {saved ? "تم الحفظ" : "احفظ لوقت لاحق"}
            </button>
          ) : null}
        </div>
      </div>
    </main>
  );
}

export function PhotoButton({ text, busy, big, onPick }: { text: string; busy: boolean; big?: boolean; onPick: (f: File | undefined) => void }) {
  const Icon = busy ? Loader2 : ImagePlus;
  return (
    <label
      className={
        big
          ? "flex min-h-36 w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border-strong bg-surface text-lg font-semibold hover:border-naqi-blue"
          : smallButton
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
export function GrowingText({ id, value, onChange, heading, label: name, rows, placeholder }: { id?: string; value: string; onChange: (t: string) => void; heading?: boolean; label: string; rows: number; placeholder: string }) {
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
      id={id}
      aria-label={name}
      value={value}
      rows={rows}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className={`${fieldClass} block resize-none overflow-hidden ${heading ? "text-xl font-bold" : "text-lg leading-[1.9]"}`}
    />
  );
}
