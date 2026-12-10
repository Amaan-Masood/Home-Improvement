import { getSiteOrigin, siteIsIndexable } from "@/lib/site-origin";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return siteIsIndexable()
    ? { rules: { userAgent: "*", allow: "/" }, sitemap: getSiteOrigin() + "/sitemap.xml" }
    : { rules: { userAgent: "*", allow: "/" } };
}
