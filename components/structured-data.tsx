import { headers } from "next/headers";
import { getSiteOrigin } from "@/lib/site-origin";
import { company } from "@/lib/site-content";

export function businessId() {
  return getSiteOrigin() + "/#business";
}

export function businessSchema() {
  const origin = getSiteOrigin();
  return {
    "@type": "HomeAndConstructionBusiness",
    "@id": businessId(),
    name: company.brand,
    url: origin + "/",
    logo: origin + "/media/home-improvement-services-final.webp",
    image: origin + "/media/hero-960.webp",
    telephone: company.phoneHref.replace("tel:", ""),
    email: company.email,
    areaServed: ["Birmingham", "West Midlands"],
  };
}

export async function StructuredData({ data }: { data: Record<string, unknown> }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const json = JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c");
  return <script type="application/ld+json" nonce={nonce} dangerouslySetInnerHTML={{ __html: json }} />;
}
