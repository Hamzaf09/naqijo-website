import { headers } from "next/headers";
import { isDeleterRole, isWriterRole } from "@/access/roles";
import { getPayloadClient } from "@/lib/payload/client";

/** The signed-in writer, or null when this visitor may not edit content. */
export async function getWriter() {
  const payload = await getPayloadClient();
  const { user } = await payload.auth({ headers: await headers() });
  if (!user || !isWriterRole(user as never)) return { payload, user: null, signedIn: Boolean(user) };
  return { payload, user, signedIn: true, canDelete: isDeleterRole(user as never) };
}

export function SignIn({ signedIn, what = "articles" }: { signedIn: boolean; what?: "articles" | "products" }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col items-center justify-center gap-5 p-6 text-center">
      <h1 className="text-2xl font-bold text-navy">{what === "products" ? "منتجات الموقع" : "كتابة المقالات"}</h1>
      <p className="text-lg text-fg-muted">
        {signedIn ? "حسابك لا يسمح بالتعديل على الموقع. اطلب ذلك من مدير الموقع." : "سجّل الدخول أولاً."}
      </p>
      {signedIn ? null : (
        <a href={`/admin/login?redirect=${what === "products" ? "/write/products" : "/write"}`} className="rounded-xl bg-naqi-blue px-7 py-3.5 text-lg font-bold text-white">
          تسجيل الدخول
        </a>
      )}
    </main>
  );
}
