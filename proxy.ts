import { NextResponse, type NextRequest } from "next/server";
import { contentSecurityPolicy, securityHeaders } from "./lib/security-headers";
import { siteIsIndexable } from "./lib/site-origin";

export function proxy(request: NextRequest) {
  const development = process.env.NODE_ENV !== "production";
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = contentSecurityPolicy(nonce, development);
  const requestHeaders = new Headers(request.headers);
  // Overwrite incoming values so a client cannot choose the script nonce.
  requestHeaders.set("Content-Security-Policy", csp);
  requestHeaders.set("x-nonce", nonce);
  const response = NextResponse.next({ request: { headers: requestHeaders } });
  response.headers.set("Content-Security-Policy", csp);
  for (const [key, value] of Object.entries(securityHeaders)) response.headers.set(key, value);
  if (!development) response.headers.set("Strict-Transport-Security", "max-age=31536000");
  response.headers.set("Cache-Control", "private, no-store");
  if (!siteIsIndexable() || request.nextUrl.pathname.startsWith("/api/")) {
    response.headers.set("X-Robots-Tag", "noindex");
  }
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon|brand-icon|media/|fonts/).*)"],
};
