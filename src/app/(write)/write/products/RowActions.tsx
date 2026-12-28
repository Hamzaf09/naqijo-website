"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Eye, EyeOff, Loader2 } from "lucide-react";
import { checkResponse, messageOf } from "@/components/staff/editor-kit";
import { moveProduct } from "./actions";

const button =
  "flex min-h-12 items-center justify-center gap-1.5 rounded-xl border border-border-strong bg-surface px-3 font-semibold hover:border-naqi-blue disabled:opacity-40";

/** Under each product in the list: move it up or down, hide it or show it. */
export function RowActions({ id, name, live, ready, first, last }: {
  id: number;
  name: string;
  live: boolean;
  ready: boolean;
  first: boolean;
  last: boolean;
}) {
  const router = useRouter();
  const [busy, start] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const move = (step: -1 | 1) => {
    setError(null);
    start(async () => {
      const problem = await moveProduct(id, step).catch(() => "لا يوجد اتصال بالإنترنت. لم يتغير الترتيب.");
      setError(problem);
    });
  };

  const toggle = () => {
    if (!live && !ready) return setError("المنتج ناقص. اضغط عليه وأكمل الصورة والقسم والوصف أولاً.");
    setError(null);
    start(async () => {
      try {
        await checkResponse(
          await fetch(`/api/products/${id}?locale=ar&depth=0`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ _status: live ? "draft" : "published" }),
          }),
        );
        router.refresh();
      } catch (e) {
        setError(messageOf(e));
      }
    });
  };

  return (
    <div className="mt-3">
      <div className="grid grid-cols-3 gap-2">
        <button type="button" disabled={busy || first} onClick={() => move(-1)} aria-label={`ارفع لفوق: ${name}`} className={button}>
          <ArrowUp className="size-5 text-naqi-blue" aria-hidden />
          ارفع
        </button>
        <button type="button" disabled={busy || last} onClick={() => move(1)} aria-label={`نزّل لتحت: ${name}`} className={button}>
          <ArrowDown className="size-5 text-naqi-blue" aria-hidden />
          نزّل
        </button>
        <button type="button" disabled={busy} onClick={toggle} aria-label={`${live ? "أخفِ من الموقع" : "أظهر في الموقع"}: ${name}`} className={button}>
          {busy ? (
            <Loader2 className="size-5 animate-spin text-naqi-blue" aria-hidden />
          ) : live ? (
            <EyeOff className="size-5 text-naqi-blue" aria-hidden />
          ) : (
            <Eye className="size-5 text-naqi-blue" aria-hidden />
          )}
          {live ? "أخفِه" : "أظهره"}
        </button>
      </div>
      {error ? <p role="alert" className="mt-2 font-medium text-danger">{error}</p> : null}
    </div>
  );
}
