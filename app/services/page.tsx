import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb, Callout } from "@/components/site-shell";
import { ServiceCard } from "@/components/service-card";
import { categories, services } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Home Energy Services",
  description: "Explore solar PV and batteries, EV charging, air source heat pumps, boilers, air conditioning, loft and cavity wall insulation, and commercial solar.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const selected = categories.find(({ id }) => id === category);
  const visibleServices = selected ? services.filter((service) => service.category === selected.id) : services;
  return (
    <>
      <div className="site-width">
        <Breadcrumb items={[{ label: "Services" }]} />
        <header className="page-heading">
          <h1>Home energy upgrades</h1>
          <p>Explore options for generating electricity, heating and cooling your home, keeping warmth in, and charging an electric vehicle.</p>
        </header>
        <section className="page-content" aria-label="Service catalogue" id="catalogue">
          <nav className="service-filter" aria-label="Filter services">
            <a href="/services#catalogue" className={"filter-button" + (!selected ? " active" : "")} aria-current={!selected ? "true" : undefined}>All services</a>
            {categories.map(({ id, name }) => (
              <a className={"filter-button" + (selected?.id === id ? " active" : "")}
                key={id} href={"/services?category=" + id + "#catalogue"}
                aria-current={selected?.id === id ? "true" : undefined}
              >{name}</a>
            ))}
          </nav>
          <div className="service-grid">{visibleServices.map((service) => <ServiceCard key={service.slug} service={service} />)}</div>
        </section>
      </div>
      <div className="assessment-strip">
        <div className="site-width assessment-grid">
          <h2 className="content-title">Exploring grant support?</h2>
          <div><p>Check which schemes might help with your project.</p><a className="text-link" href="/grants">View grants &amp; funding <ArrowUpRight size={18} aria-hidden /></a></div>
        </div>
      </div>
      <Callout />
    </>
  );
}
