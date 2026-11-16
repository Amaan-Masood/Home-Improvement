import { getSiteOrigin } from "@/lib/site-origin";
import type { MetadataRoute } from "next";
import { services } from "@/lib/site-content";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  return ["/", "/services", "/grants", "/areas", "/about", "/faq", "/contact", "/privacy",
    ...services.map((service) => "/services/" + service.slug),
  ].map((path) => ({ url: origin + path }));
}
