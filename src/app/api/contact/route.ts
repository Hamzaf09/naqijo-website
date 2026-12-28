import { after } from "next/server";
import type { Payload } from "payload";
import { rateLimit } from "@/agent/ratelimit";
import { contactRequestSchema, type ContactRequestInput } from "@/lib/contact-request";
import { getServerURL } from "@/lib/env";
import { getPayloadClient } from "@/lib/payload/client";

export const dynamic = "force-dynamic";
export const maxDuration = 30;

const MAX_BODY = 16_000;

const reply = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

const clientIp = (req: Request) =>
  req.headers.get("x-real-ip") ||
  req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
  "unknown";

const INTENT_AR = { purchase: "شراء وتركيب", maintenance: "صيانة", consultation: "استشارة هندسية" };

/** Who gets the e-mail: Settings → "request e-mails", else the handoff list, else the public address. */
async function recipients(payload: Payload): Promise<string[]> {
  const settings = await payload.findGlobal({ slug: "settings", depth: 0 });
  const raw = settings.requestEmails || process.env.HANDOFF_NOTIFY_EMAILS || settings.email || "";
  return raw.split(/[,;\s]+/).filter((e) => e.includes("@"));
}

async function notifyTeam(payload: Payload, id: number | string, v: ContactRequestInput) {
  if (!process.env.RESEND_API_KEY && !process.env.SMTP_HOST) return;
  let notification: "sent" | "failed" = "failed";
  try {
    const to = await recipients(payload);
    if (to.length === 0) return;
    await payload.sendEmail({
      to,
      // Header value: strip line breaks from visitor input.
      subject: `طلب جديد من الموقع — ${v.name.replace(/[\r\n]+/g, " ")}`,
      text: [
        `النوع: ${INTENT_AR[v.intent]}`,
        `الاسم: ${v.name}`,
        `الهاتف: ${v.phone}`,
        v.email && `البريد: ${v.email}`,
        v.city && `المنطقة: ${v.city}`,
        v.notes && `التفاصيل: ${v.notes}`,
        `${getServerURL()}/admin/collections/contact-requests/${id}`,
      ]
        .filter(Boolean)
        .join("\n"),
    });
    notification = "sent";
  } catch (err) {
    payload.logger.error({ err, msg: "[contact] notification e-mail failed" });
  }
  await payload
    .update({ collection: "contact-requests", id, data: { notification }, overrideAccess: true })
    .catch((err) => payload.logger.error({ err, msg: "[contact] status update failed" }));
}

/** Saves a website request. The visitor sees "received" ONLY after this succeeds. */
export async function POST(req: Request) {
  const limit = rateLimit(`contact:${clientIp(req)}`, 5, 10 * 60_000);
  if (!limit.allowed) {
    return reply(429, { error: "rate_limited" }, { "Retry-After": String(limit.retryAfterSec) });
  }

  const raw = await req.text();
  if (raw.length > MAX_BODY) return reply(413, { error: "too_large" });
  let json: unknown = null;
  try {
    json = JSON.parse(raw);
  } catch {
    // Falls through to the validation error below.
  }
  const parsed = contactRequestSchema.safeParse(json);
  if (!parsed.success) return reply(400, { error: "invalid" });

  const { website, ...v } = parsed.data;
  // Bots get the same answer as people, so they have nothing to adapt to.
  if (website) return reply(201, { ok: true });

  const payload = await getPayloadClient();
  try {
    const doc = await payload.create({
      collection: "contact-requests",
      overrideAccess: true,
      data: {
        state: "new",
        intent: v.intent,
        propertyType: v.propertyType || undefined,
        city: v.city || undefined,
        notes: v.notes || undefined,
        name: v.name,
        phone: v.phone,
        email: v.email || undefined,
        locale: v.locale,
        notification: "not_configured",
      },
    });
    after(() => notifyTeam(payload, doc.id, v));
    return reply(201, { ok: true });
  } catch (err) {
    payload.logger.error({ err, msg: "[contact] saving the request failed" });
    return reply(500, { error: "save_failed" });
  }
}
