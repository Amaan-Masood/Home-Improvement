import type { Metadata } from "next";
import { ArrowUpRight, House, Thermometer } from "lucide-react";
import { Breadcrumb, Callout } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Home Energy Grants & Funding",
  description: "Ask us about heat pump funding, Warm Homes: Local Grant and which options may be available for your home in the West Midlands.",
  alternates: { canonical: "/grants" },
};

const fundingOptions = [
  {
    id: "heat-pump-funding",
    title: "Heat pump funding",
    coverage: "England and Wales",
    description: "Eligible properties can receive help with the cost of replacing certain existing heating systems with a heat pump. We’ll discuss your heating system, assess the work and explain any contribution you may need to make.",
    href: "/contact?service=air-source-heat-pumps",
    label: "Ask about heat pump funding",
    icon: Thermometer,
  },
  {
    id: "warm-homes-local-grant",
    title: "Warm Homes: Local Grant",
    coverage: "England",
    description: "Eligible households in less energy-efficient, privately owned homes may qualify for council-led improvements. Depending on the survey and local funding, the work may include insulation, heating upgrades or solar panels.",
    href: "/contact?service=funding",
    label: "Ask about eligibility",
    icon: House,
  },
];

export default function GrantsPage() {
  return (
    <>
      <div className="site-width">
        <Breadcrumb items={[{ label: "Grants & funding" }]} />
        <header className="page-heading">
          <h1>Grants &amp; funding</h1>
          <p>Book a free assessment and we’ll check which funding options could help with your home energy upgrade. Eligibility and funding depend on your property and the relevant scheme.</p>
        </header>
        <div className="page-content">
          <div className="scheme-list">
            {fundingOptions.map(({ id, title, coverage, description, href, label, icon: Icon }) => (
              <section className="scheme-card" id={id} key={id}>
                <span className="scheme-icon"><Icon size={25} aria-hidden /></span>
                <div><p className="eyebrow">{coverage}</p><h2>{title}</h2><p>{description}</p></div>
                <a className="button button--outline" href={href}>{label} <ArrowUpRight size={18} aria-hidden /></a>
              </section>
            ))}
          </div>
          <section className="info-panel" id="payment-options">
            <h2>Paying for an upgrade yourself</h2>
            <p>We’ll give you a written quote that explains the proposed work, costs and warranties. You can discuss payment options with our team during your assessment.</p>
          </section>
        </div>
      </div>
      <Callout title="Want help checking your eligibility?" detail="Tell us about your home and the work you’re considering." href="/contact?service=funding" />
    </>
  );
}
