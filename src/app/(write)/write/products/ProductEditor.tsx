"use client";

import { useState } from "react";
import { X } from "lucide-react";
import {
  EditorFrame, fieldClass, GrowingText, labelClass, PhotoButton, useStaffDoc, type Photo, type SaveAction,
} from "@/components/staff/editor-kit";
import { blocksToContent, parsePrice } from "@/lib/article-blocks";

type Availability = "available" | "on-order" | "out-of-stock";

export interface EditableProduct {
  id: number;
  name: string;
  image: Photo | null;
  gallery: Photo[];
  price: string;
  currency: "JOD" | "USD";
  startingFrom: boolean;
  category: number | null;
  availability: Availability;
  short: string;
  /** null: the text uses formatting this page cannot show, so it is left alone. */
  details: string | null;
  published: boolean;
}

const AVAILABILITY: [Availability, string][] = [
  ["available", "متوفر"],
  ["on-order", "حسب الطلب"],
  ["out-of-stock", "غير متوفر حالياً"],
];

export function ProductEditor({ product, categories, canDelete }: {
  product: EditableProduct | null;
  categories: { id: number; name: string }[];
  canDelete: boolean;
}) {
  const doc = useStaffDoc({
    collection: "products", id: product?.id ?? null, published: product?.published ?? false, listHref: "/write/products",
  });
  const { id, busy, touch, live } = doc;
  const [name, setName] = useState(product?.name ?? "");
  const [image, setImage] = useState(product?.image ?? null);
  const [gallery, setGallery] = useState(product?.gallery ?? []);
  const [price, setPrice] = useState(product?.price ?? "");
  const [startingFrom, setStartingFrom] = useState(product?.startingFrom ?? false);
  const [category, setCategory] = useState(product?.category ?? null);
  const [availability, setAvailability] = useState<Availability>(product?.availability ?? "available");
  const [short, setShort] = useState(product?.short ?? "");
  const [details, setDetails] = useState(product?.details ?? "");
  const locked = product !== null && product.details === null;
  const currency = product?.currency ?? "JOD";
  const alt = name.trim() || "صورة المنتج";

  const save = (action: SaveAction) => {
    if (!name.trim()) return doc.fail("اكتب اسم المنتج أولاً.");
    const amount = parsePrice(price);
    if (amount === undefined) return doc.fail("اكتب السعر رقماً فقط، مثل 120، أو اتركه فارغاً.");
    if (action !== "draft") {
      if (!image) return doc.fail("اختر صورة للمنتج أولاً.");
      if (!category) return doc.fail("اختر قسم المنتج أولاً.");
      if (!short.trim()) return doc.fail("اكتب وصفاً قصيراً للمنتج أولاً.");
    }
    return doc.save(action, {
      name: name.trim(),
      mainImage: image?.id ?? null,
      gallery: gallery.map((g) => g.id),
      pricing: { amount, currency, startingFrom },
      category,
      // A subcategory belongs to its category, so it goes when the category changes.
      ...(product && category !== product.category ? { subcategory: null } : {}),
      availability,
      shortDescription: short.trim(),
      ...(locked ? {} : { fullDescription: blocksToContent([{ type: "text", text: details }]) }),
    });
  };

  return (
    <EditorFrame
      doc={doc}
      title={name}
      canDelete={canDelete}
      onSave={save}
      livePath={live ? `/ar/products/${live.slug}` : null}
      words={{
        list: "كل المنتجات",
        heading: id ? "تعديل المنتج" : "منتج جديد",
        publish: "انشر المنتج",
        done: "المنتج ظاهر في الموقع",
        hide: "أخفِ المنتج من الموقع",
        remove: "احذف المنتج",
      }}
    >
      <label className="block">
        <span className={labelClass}>اسم المنتج</span>
        <input
          value={name}
          onChange={(e) => { touch(); setName(e.target.value); }}
          placeholder="مثال: فلتر مياه 7 مراحل"
          className={`${fieldClass} text-xl font-semibold`}
        />
      </label>

      <div>
        <span className={labelClass}>صورة المنتج</span>
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element -- staff-only preview of an upload
          <img src={image.url} alt="صورة المنتج" className="mb-3 aspect-[4/3] w-full rounded-2xl border border-border bg-surface object-contain" />
        ) : null}
        <PhotoButton
          text={image ? "غيّر الصورة" : "اختر صورة"}
          busy={busy === "photo"}
          big={!image}
          onPick={(f) => doc.photo(f, alt, setImage)}
        />
        {image ? (
          <div className="mt-6">
            <span className="mb-2.5 block text-lg font-semibold">صور إضافية (اختياري)</span>
            {gallery.length > 0 ? (
              <ul className="mb-3 grid grid-cols-3 gap-3 sm:grid-cols-4">
                {gallery.map((g) => (
                  <li key={g.id} className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element -- staff-only preview of an upload */}
                    <img src={g.url} alt="صورة إضافية" className="aspect-square w-full rounded-xl border border-border bg-surface object-contain" />
                    <button
                      type="button"
                      aria-label="احذف هذه الصورة"
                      onClick={() => { touch(); setGallery((gs) => gs.filter((x) => x.id !== g.id)); }}
                      className="absolute end-1 top-1 grid size-10 place-items-center rounded-full border border-border bg-surface text-danger"
                    >
                      <X className="size-5" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            ) : null}
            <PhotoButton
              text="أضف صورة"
              busy={busy === "photo"}
              onPick={(f) => doc.photo(f, alt, (p) => setGallery((gs) => [...gs, p]))}
            />
          </div>
        ) : null}
      </div>

      <div>
        <label htmlFor="price" className={labelClass}>السعر</label>
        <div className="flex items-center gap-3">
          <input
            id="price"
            value={price}
            inputMode="decimal"
            autoComplete="off"
            onChange={(e) => { touch(); setPrice(e.target.value); }}
            placeholder="120"
            className={`${fieldClass} max-w-48 text-2xl font-bold`}
          />
          <span className="text-lg font-semibold">{currency === "USD" ? "دولار" : "دينار"}</span>
        </div>
        <p className="mt-2.5 text-fg-muted">إذا تركته فارغاً لن يظهر سعر، ويظهر بدلاً منه طلب عرض سعر.</p>
        <label className="mt-2 inline-flex min-h-12 cursor-pointer items-center gap-3 text-lg">
          <input
            type="checkbox"
            checked={startingFrom}
            onChange={(e) => { touch(); setStartingFrom(e.target.checked); }}
            className="size-5 accent-[var(--naqi-blue)]"
          />
          اكتب «يبدأ من» قبل السعر
        </label>
      </div>

      <label className="block">
        <span className={labelClass}>القسم</span>
        <select
          value={category ?? ""}
          onChange={(e) => { touch(); setCategory(Number(e.target.value) || null); }}
          className={`${fieldClass} min-h-14 text-lg`}
        >
          <option value="">اختر القسم</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      </label>

      <fieldset>
        <legend className={labelClass}>هل هو متوفر؟</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          {AVAILABILITY.map(([value, text]) => (
            <label key={value} className="flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border border-border-strong bg-surface px-4 text-lg font-medium has-checked:border-naqi-blue has-checked:bg-bg-blue">
              <input type="radio" name="availability" checked={availability === value} onChange={() => { touch(); setAvailability(value); }} className="size-5 accent-[var(--naqi-blue)]" />
              {text}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor="short" className={labelClass}>وصف قصير</label>
        <GrowingText
          id="short"
          label="وصف قصير"
          value={short}
          rows={3}
          onChange={(t) => { touch(); setShort(t); }}
          placeholder="جملة أو جملتان: ما هو المنتج ولمن يناسب؟"
        />
      </div>

      <div>
        <label htmlFor="details" className={labelClass}>تفاصيل أكثر (اختياري)</label>
        {locked ? (
          <p className="rounded-2xl bg-bg-blue p-5 text-lg leading-relaxed">
            تفاصيل هذا المنتج فيها تنسيق خاص. عدّلها من{" "}
            <a href={`/admin/collections/products/${id}`} className="font-semibold text-naqi-blue underline">الصفحة الكاملة</a>.
          </p>
        ) : (
          <GrowingText
            id="details"
            label="تفاصيل أكثر"
            value={details}
            rows={5}
            onChange={(t) => { touch(); setDetails(t); }}
            placeholder="المراحل، المميزات، الكفالة، التركيب…"
          />
        )}
      </div>

      {id ? (
        <p className="text-fg-muted">
          جدول المواصفات والملفات والأسئلة الشائعة تعدّل من{" "}
          <a href={`/admin/collections/products/${id}`} className="font-medium text-naqi-blue underline">الصفحة الكاملة</a>.
        </p>
      ) : null}
    </EditorFrame>
  );
}
