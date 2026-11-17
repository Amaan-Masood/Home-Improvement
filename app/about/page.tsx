import type { Metadata } from "next";
import { Breadcrumb, Callout, ProcessSteps, QuoteLink, TextLink } from "@/components/site-shell";
import { company } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About us",
  description: "Meet Home Improvement Services Ltd, a Birmingham company installing solar panels and managing home energy upgrades across the West Midlands.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <div className="site-width">
        <Breadcrumb items={[{ label: "About us" }]} />
        <section className="detail-hero">
          <div className="detail-hero-copy">
            <p className="eyebrow">About us</p>
            <h1>Who We Are</h1>
            <p>Home Improvement Services was founded to make energy upgrades simple for everyday families.</p>
            <p>We’re based in Birmingham, and we help homeowners across the West Midlands make their homes warmer, cheaper to run and smarter.</p>
            <div className="content-actions"><QuoteLink dark /><TextLink href="/areas">Areas we cover</TextLink></div>
          </div>
          <div className="detail-hero-image">
            <img src="/media/consultation.webp" alt="An adviser and a homeowner reviewing plans at a kitchen table" width="960" height="800" fetchPriority="high" />
          </div>
        </section>
        <section className="page-content">
          <div className="copy-stack">
            <h2>Experience You Can Trust</h2>
            <p>Home Improvement Services Ltd was registered in July 2025. Our team has been working in the UK energy and ECO industry since 2024.</p>
            <p>In that time, we’ve helped facilitate energy upgrades for over 1,000 customers under the ECO scheme, from insulation and heating to solar.</p>
          </div>
        </section>
      </div>
      <section className="assessment-strip">
        <div className="site-width assessment-grid">
          <div>
            <h2 className="content-title">How we look after your installation</h2>
            <p className="detail-copy">Our team installs solar panels directly. We manage other energy upgrades with our certified installation partners where needed and explain the work, costs and warranties before you decide.</p>
          </div>
          <ProcessSteps />
        </div>
      </section>
      <section className="site-width related-services">
        <div className="copy-stack">
          <h2>Company details</h2>
          <p>{company.brand} is registered in England and Wales under company number {company.companyNumber}. Our registered office is {company.address}.</p>
        </div>
      </section>
      <Callout />
    </>
  );
}
