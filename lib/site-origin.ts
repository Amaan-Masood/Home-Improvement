export function getSiteOrigin(): string {
  const configuredUrl = process.env.SITE_URL?.trim();
  if (!configuredUrl && process.env.NODE_ENV === "production") {
    throw new Error("Set SITE_URL to the canonical HTTPS origin before building or starting the site.");
  }
  const url = new URL(configuredUrl || "http://localhost:3000");

  if (url.origin === "null" || url.href !== url.origin + "/" ||
      (url.protocol !== "https:" && (url.protocol !== "http:" || !isLoopback(url.hostname)))) {
    throw new Error("SITE_URL must be an HTTPS origin, or a loopback HTTP origin for local checks.");
  }

  return url.origin;
}

function isLoopback(hostname: string) {
  return ["localhost", "127.0.0.1", "[::1]"].includes(hostname);
}

export function siteIsIndexable() {
  const site = new URL(getSiteOrigin());
  return process.env.NODE_ENV === "production" && !isLoopback(site.hostname) && process.env.SITE_NOINDEX === "0";
}
