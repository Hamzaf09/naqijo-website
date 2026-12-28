import "./env";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { getPayload, type Payload } from "payload";

vi.mock("next/server", async (orig) => ({
  ...(await orig<typeof import("next/server")>()),
  // Outside a real request there is no "after response" phase: run right away.
  after: (fn: () => unknown) => void fn(),
}));

import config from "@/payload.config";
import { POST } from "@/app/api/contact/route";
import { _resetRateLimits } from "@/agent/ratelimit";
import { getPostBySlug, getPosts } from "@/data/posts";
import { getCmsCategory } from "@/data/products";
import { getAllServices } from "@/data/services";
import { getGuideCards } from "@/data/guides";

let payload: Payload;
type AnyDoc = Record<string, unknown> & { id: number };
const stamp = Date.now().toString(36);

const user = async (role: "admin" | "editor" | "sales" | "viewer") => {
  const email = `${role}-${stamp}@example.test`;
  const doc = await payload.create({
    collection: "users",
    data: { email, password: `pw-${stamp}-${role}`, role },
  });
  return { ...doc, collection: "users" as const };
};
const as = (u: unknown) => ({ overrideAccess: false as const, user: u as never });
const anon = { overrideAccess: false as const };

const send = (body: unknown, ip = "10.0.0.1") =>
  POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "x-real-ip": ip },
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
const valid = {
  intent: "purchase",
  propertyType: "villa",
  city: "عمّان",
  notes: "",
  name: "زائر تجريبي",
  phone: "0790000000",
  email: "",
  locale: "ar",
};

let admin: AnyDoc, editor: AnyDoc, sales: AnyDoc;

beforeAll(async () => {
  payload = await getPayload({ config });
  admin = (await user("admin")) as never;
  editor = (await user("editor")) as never;
  sales = (await user("sales")) as never;
}, 60_000);
afterAll(async () => {
  await payload.db.destroy?.();
});

describe("user accounts are private", () => {
  it("signed-out visitors can neither list, read nor change users", async () => {
    await expect(payload.find({ collection: "users", ...anon })).rejects.toThrow();
    await expect(payload.findByID({ collection: "users", id: admin.id, ...anon })).rejects.toThrow();
    await expect(
      payload.update({ collection: "users", where: { id: { exists: true } }, data: { name: "x" }, ...anon }),
    ).rejects.toThrow();
    await expect(
      payload.update({ collection: "users", id: admin.id, data: { name: "x" }, ...anon }),
    ).rejects.toThrow();
  });

  it("staff see and edit only themselves and cannot raise their role", async () => {
    const list = await payload.find({ collection: "users", ...as(editor) });
    expect(list.docs.map((d) => d.id)).toEqual([editor.id]);
    const bulk = await payload.update({
      collection: "users",
      where: { id: { exists: true } },
      data: { name: "me" },
      ...as(editor),
    });
    expect(bulk.docs.map((d) => d.id)).toEqual([editor.id]);
    await payload.update({ collection: "users", id: editor.id, data: { role: "admin" }, ...as(editor) });
    const after = await payload.findByID({ collection: "users", id: editor.id });
    expect(after.role).toBe("editor");
  });

  it("admins see everyone", async () => {
    const list = await payload.find({ collection: "users", ...as(admin) });
    expect(list.totalDocs).toBeGreaterThanOrEqual(3);
  });
});

describe("drafts", () => {
  it("are hidden from the public and visible to staff", async () => {
    const draft = await payload.create({
      collection: "posts",
      data: { title: `مسودة ${stamp}`, _status: "draft" } as never,
      draft: true,
    });
    const pub = await payload.find({ collection: "posts", where: { id: { equals: draft.id } }, ...anon });
    expect(pub.totalDocs).toBe(0);
    await expect(payload.findByID({ collection: "posts", id: draft.id, ...anon })).rejects.toThrow();
    await expect(payload.findVersions({ collection: "posts", ...anon })).rejects.toThrow();
    const staff = await payload.find({
      collection: "posts",
      where: { id: { equals: draft.id } },
      ...as(editor),
    });
    expect(staff.totalDocs).toBe(1);
    expect((await getPosts("article", "ar")).some((p) => p.slug === draft.slug)).toBe(false);
  });
});

describe("blog", () => {
  it("builds a slug from an Arabic title, keeps it unique, and keeps it on edit", async () => {
    const data = { title: `كيف نختار الفلتر ${stamp}`, _status: "published" } as never;
    const a = await payload.create({ collection: "posts", data });
    const b = await payload.create({ collection: "posts", data });
    expect(a.slug).toMatch(/^kyf-nkhtar-alfltr-[a-z0-9]+$/);
    expect(b.slug).toBe(`${a.slug}-2`);
    const edited = await payload.update({
      collection: "posts",
      id: a.id,
      data: { title: "عنوان جديد" },
    });
    expect(edited.slug).toBe(a.slug);
  });

  it("shows a published post only in the languages it is written in", async () => {
    const p = await payload.create({
      collection: "posts",
      locale: "ar",
      data: { title: `مقال ${stamp}`, author: "founder", _status: "published" } as never,
    });
    const ar = await getPostBySlug("article", p.slug!, "ar");
    expect(ar?.locales).toEqual(["ar"]);
    expect(ar?.author.isFounder).toBe(true);
    expect(await getPostBySlug("article", p.slug!, "en")).toBeNull();
    expect(await getPostBySlug("guide", p.slug!, "ar")).toBeNull();
  });

  it("lists admin guides alongside the built-in ones", async () => {
    const before = await getGuideCards("ar");
    await payload.create({
      collection: "posts",
      data: { title: `دليل ${stamp}`, kind: "guide", _status: "published" } as never,
    });
    expect((await getGuideCards("ar")).length).toBeGreaterThanOrEqual(before.length);
    expect((await getGuideCards("en")).length).toBeGreaterThanOrEqual(6);
  });
});

describe("services and categories come from the admin", () => {
  it("falls back to the built-in services, then follows the admin", async () => {
    expect((await getAllServices()).length).toBeGreaterThan(0);
    const s = await payload.create({
      collection: "services",
      data: {
        name: `خدمة ${stamp}`,
        headline: "عنوان",
        shortDescription: "وصف",
        _status: "published",
      } as never,
    });
    expect((await getAllServices()).some((x) => x.slug === s.slug)).toBe(true);
  });

  it("hides draft categories", async () => {
    const c = await payload.create({
      collection: "categories",
      data: { name: `فئة ${stamp}`, status: "draft" },
    });
    expect(await getCmsCategory(c.slug!)).toBeNull();
    const pub = await payload.find({ collection: "categories", where: { id: { equals: c.id } }, ...anon });
    expect(pub.totalDocs).toBe(0);
    await payload.update({ collection: "categories", id: c.id, data: { status: "published" } });
    expect((await getCmsCategory(c.slug!))?.label.ar).toBe(`فئة ${stamp}`);
  });
});

describe("contact requests", () => {
  const count = async () => (await payload.count({ collection: "contact-requests" })).totalDocs;

  it("saves a valid request that only inbox staff can open", async () => {
    const before = await count();
    expect((await send(valid)).status).toBe(201);
    expect(await count()).toBe(before + 1);
    await expect(payload.find({ collection: "contact-requests", ...anon })).rejects.toThrow();
    await expect(payload.find({ collection: "contact-requests", ...as(editor) })).rejects.toThrow();
    const seen = await payload.find({ collection: "contact-requests", ...as(sales) });
    expect(seen.docs[0]).toMatchObject({ name: "زائر تجريبي", state: "new" });
  });

  it("rejects bad input and ignores bots without saving", async () => {
    const before = await count();
    expect((await send("not json", "10.0.0.2")).status).toBe(400);
    expect((await send({ ...valid, phone: "abc" }, "10.0.0.2")).status).toBe(400);
    expect((await send({ ...valid, intent: "other" }, "10.0.0.2")).status).toBe(400);
    expect((await send("x".repeat(20_000), "10.0.0.2")).status).toBe(413);
    expect((await send({ ...valid, website: "http://spam" }, "10.0.0.3")).status).toBe(201);
    expect(await count()).toBe(before);
  });

  it("limits repeated requests from one address", async () => {
    _resetRateLimits();
    const codes: number[] = [];
    for (let i = 0; i < 6; i++) codes.push((await send(valid, "10.0.0.9")).status);
    expect(codes).toEqual([201, 201, 201, 201, 201, 429]);
  });

  it("does not expose the notification addresses", async () => {
    await payload.updateGlobal({ slug: "settings", data: { requestEmails: "team@example.test" } });
    const pub = await payload.findGlobal({ slug: "settings", ...anon });
    expect(pub.requestEmails).toBeUndefined();
  });
});
