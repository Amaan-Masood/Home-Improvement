import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, CircleCheck } from "lucide-react";
import { Breadcrumb, Callout, QuoteLink, TextLink } from "@/components/site-shell";
import { categories, services } from "@/lib/site-content";
import { ServiceCard } from "@/components/service-card";
import { businessId, StructuredData } from "@/components/structured-data";
import { getSiteOrigin } from "@/lib/site-origin";

type ServicePageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return { title: "Service unavailable" };
  const path = "/services/" + service.slug;
  const description = service.summary + " Enquire in Birmingham and the West Midlands.";
  return {
    title: service.name,
    description,
    alternates: { canonical: path },
    openGraph: { title: service.name, description, url: path, images: [{ url: "/media/" + service.image + ".webp", alt: service.alt }] },
  };
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  const category = categories.find(({ id }) => id === service.category);
  const related = services.filter((item) => item.category === service.category && item.slug !== service.slug);
  const suggested = (related.length ? related : services.filter((item) => item.category === "solar")).slice(0, 2);
  const contact = "/contact?service=" + service.slug;

  return (
    <>
      <StructuredData data={{
        "@type": "Service",
        name: service.name,
        description: service.summary,
        url: getSiteOrigin() + "/services/" + service.slug,
        provider: { "@id": businessId() },
        areaServed: ["Birmingham", "West Midlands"],
      }} />
      <div className="site-width">
        <Breadcrumb items={[{ label: "Services", href: "/services" }, { label: service.name }]} />
        <section className="detail-hero">
          <div className="detail-hero-copy">
            <p className="eyebrow">{category?.name}</p>
            <h1>{service.name}</h1>
            <p>{service.summary}</p>
            <div className="content-actions">
              <QuoteLink dark href={contact} />
              {service.funding && <TextLink href={"/grants#" + service.funding}>Explore grants</TextLink>}
            </div>
          </div>
          <div className="detail-hero-image">
            <img src={"/media/" + service.image + ".webp"} alt={service.alt} width="832" height="560" fetchPriority="high" />
          </div>
        </section>

        <section className="service-detail">
          <h2>What to consider</h2>
          <p className="detail-copy">{service.introduction}</p>
          <div className="benefit-grid">
            {service.benefits.map(({ title, detail }) => (
              <article className="benefit-card" key={title}>
                <CircleCheck size={23} aria-hidden />
                <h3>{title}</h3><p>{detail}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
      <section className="assessment-strip">
        <div className="site-width assessment-grid">
          <h2 className="content-title">What an assessment looks at</h2>
          <ul className="check-list">
            {service.checks.map((item) => <li key={item}><Check size={19} aria-hidden />{item}</li>)}
          </ul>
        </div>
      </section>
      <section className="site-width related-services">
        <div className="section-heading heading-with-link"><h2>Related services</h2><TextLink href="/services">All services</TextLink></div>
        <div className="service-grid">{suggested.map((item) => <ServiceCard key={item.slug} service={item} related />)}</div>
      </section>
      <Callout href={contact} />
    </>
  );
}
