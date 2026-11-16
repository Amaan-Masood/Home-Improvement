export function getSiteOrigin(): string {
  const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL;
  const configuredUrl = process.env.SITE_URL?.trim();
  const url = new URL(configuredUrl || (vercelHost ? "https://" + vercelHost : "http://localhost:3000"));

  if (url.protocol !== "https:" && url.protocol !== "http:") {
    throw new Error("SITE_URL must use http or https.");
  }

  return url.origin;
}
