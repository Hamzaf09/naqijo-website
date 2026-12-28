import { NextRequest } from "next/server";
import { describe, expect, it, vi } from "vitest";

// The public site's own routing is not under test, and it does not load outside Next.
vi.mock("next-intl/middleware", async () => {
  const { NextResponse } = await import("next/server");
  return { default: () => () => NextResponse.next() };
});

const { default: proxy } = await import("@/proxy");

const open = (path: string, cookie?: string) =>
  proxy(new NextRequest(`https://x.test${path}`, { headers: { "accept-language": "en-US,en", ...(cookie ? { cookie } : {}) } }));

describe("admin language", () => {
  it("starts in Arabic even when the browser is English, and keeps the login cookie", () => {
    const res = open("/admin", "payload-token=t");
    expect(res.cookies.get("payload-lng")?.value).toBe("ar");
    expect(res.headers.get("x-middleware-request-cookie")).toMatch(/payload-token=t.*payload-lng=ar/);
  });
  it("respects a language chosen in the account page", () => {
    expect(open("/admin/account", "payload-lng=en").cookies.get("payload-lng")).toBeUndefined();
  });
  it("leaves the public site alone", () => {
    expect(open("/ar/about").cookies.get("payload-lng")).toBeUndefined();
  });
});
