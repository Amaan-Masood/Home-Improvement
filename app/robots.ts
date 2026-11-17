import { getSiteOrigin } from "@/lib/site-origin";
import { company } from "@/lib/site-content";
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: getSiteOrigin() + "/sitemap.xml" };
}
