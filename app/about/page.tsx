import type { Metadata } from "next";
import { Breadcrumb, Callout, ProcessSteps, QuoteLink, TextLink } from "@/components/site-shell";
import { company } from "@/lib/grants4";

export const metadata: Metadata = {
  title: "About Grants4",
  description: "Meet Grants4, a Birmingham-based home energy assessment and installer referral service for the West Midlands.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <div className="site-width">
        <Breadcrumb items={[{ label: "About us" }]} />
        <section className="detail-hero">
          <div className="detail-hero-copy">
            <p className="eyebrow">About Grants4</p>
            <h1>Local help with home energy upgrades</h1>
            <p>Grants4 helps people in Birmingham and the West Midlands understand their options for solar, heating, insulation and other energy improvements. We’ll discuss your property, look at relevant funding and introduce you to a suitable installer when you’re ready.</p>
            <div className="content-actions"><QuoteLink dark /><TextLink href="/areas">Areas we cover</TextLink></div>
          </div>
          <div className="detail-hero-image">
            <img src="/media/consultation.webp" alt="An adviser and a homeowner reviewing plans at a kitchen table" width="960" height="800" fetchPriority="high" />
          </div>
        </section>
      </div>
      <section className="assessment-strip">
        <div className="site-width assessment-grid">
          <div>
            <h2 className="content-title">What happens after you enquire</h2>
            <p className="detail-copy">We stay in touch as you consider your options. Your agreement for any installation is with the installation partner, who sets out the terms, certification and warranties.</p>
          </div>
          <ProcessSteps />
        </div>
      </section>
      <section className="site-width related-services">
        <div className="copy-stack">
          <h2>Company details</h2>
          <p>{company.brand} is a trading name of {company.legalName}, registered in England and Wales. You can look up company number <a href={company.register}>{company.companyNumber}</a> at Companies House.</p>
        </div>
      </section>
      <Callout />
    </>
  );
}
