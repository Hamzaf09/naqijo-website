import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";

const site = createMiddleware(routing);

/** The cookie Payload keeps the admin's display language in. */
const ADMIN_LANGUAGE = "payload-lng";

export default function proxy(request: NextRequest) {
  if (!/^\/admin(\/|$)/.test(request.nextUrl.pathname)) return site(request);

  // Payload follows the browser's language, so a browser set to English opened
  // the admin in English. Start in Arabic; a choice made in the account page wins.
  if (request.cookies.has(ADMIN_LANGUAGE)) return NextResponse.next();
  request.cookies.set(ADMIN_LANGUAGE, "ar");
  const response = NextResponse.next({ request: { headers: new Headers(request.headers) } });
  response.cookies.set(ADMIN_LANGUAGE, "ar", { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return response;
}

export const config = {
  // Match all pathnames except the Payload admin/API, the health endpoint,
  // Next internals, and static files. `admin`/`api` are owned by Payload (the
  // (payload) route group), `inbox` is the staff AI-assistant dashboard (Arabic
  // only, not part of the public localized site) and `health` is an unlocalized route handler — none
  // may be locale-prefixed. `write` is the simple article page for staff, `card/` holds the bilingual digital business cards.
  matcher: [
    "/((?!api|admin|inbox|write|health|card/|_next|_vercel|.*\\..*).*)",
    // The admin, only until its display language is known.
    { source: "/admin/:path*", missing: [{ type: "cookie", key: "payload-lng" }] },
  ],
};
