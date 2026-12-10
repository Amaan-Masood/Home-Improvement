import { getSiteOrigin, siteIsIndexable } from "@/lib/site-origin";
import type { MetadataRoute } from "next";
import { services } from "@/lib/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!siteIsIndexable()) return [];
  return ["/", "/services", "/grants", "/areas", "/about", "/faq", "/contact", "/privacy", "/cookies",
    ...services.map((service) => "/services/" + service.slug),
  ].map((path) => ({ url: getSiteOrigin() + path }));
}
