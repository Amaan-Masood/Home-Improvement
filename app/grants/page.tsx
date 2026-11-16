import type { Metadata } from "next";
import { ArrowUpRight, House, Thermometer, Zap } from "lucide-react";
import { Breadcrumb, Callout } from "@/components/site-shell";
import { schemes } from "@/lib/grants4";

export const metadata: Metadata = {
  title: "Home Energy Grants & Funding",
  description: "Find official eligibility information for the Boiler Upgrade Scheme, Warm Homes: Local Grant and ECO4, and ask about funding options for your home.",
  alternates: { canonical: "/grants" },
};

const fundingSchemes = [
  {
    id: "boiler-upgrade-scheme",
    title: "Boiler Upgrade Scheme",
    coverage: "England and Wales",
    description: "Eligible properties can receive a grant towards replacing certain existing heating systems with a heat pump. An MCS-certified installer can check the proposed installation, explain any contribution you may need to make and apply on your behalf.",
    link: schemes.bus,
    linkLabel: "Check GOV.UK guidance",
    icon: Thermometer,
  },
  {
    id: "warm-homes-local-grant",
    title: "Warm Homes: Local Grant",
    coverage: "England",
    description: "Eligible households in less energy-efficient, privately owned homes can apply for council-led improvements. Depending on the survey and local funding, agreed works may include insulation, heating upgrades or solar panels.",
    link: schemes.local,
    linkLabel: "Check eligibility on GOV.UK",
    icon: House,
  },
  {
    id: "eco4",
    title: "Energy Company Obligation (ECO4)",
    coverage: "Great Britain",
    description: "ECO4 supports energy-efficiency measures for some households. Check Ofgem’s latest scheme information and ask a participating energy supplier or your council whether support is available for your property.",
    link: schemes.eco,
    linkLabel: "Read Ofgem guidance",
    icon: Zap,
  },
];

export default function GrantsPage() {
  return (
    <>
      <div className="site-width">
        <Breadcrumb items={[{ label: "Grants & funding" }]} />
        <header className="page-heading">
          <h1>Grants &amp; funding</h1>
          <p>Find out which funding routes are worth checking before you commit to a home energy upgrade. Eligibility, coverage and the amount you may receive depend on the scheme and your property.</p>
        </header>
        <div className="page-content">
          <div className="scheme-list">
            {fundingSchemes.map(({ id, title, coverage, description, link, linkLabel, icon: Icon }) => (
              <section className="scheme-card" id={id} key={id}>
                <span className="scheme-icon"><Icon size={25} aria-hidden /></span>
                <div><p className="eyebrow">{coverage}</p><h2>{title}</h2><p>{description}</p></div>
                <a className="button button--outline" href={link}>{linkLabel} <ArrowUpRight size={18} aria-hidden /></a>
              </section>
            ))}
          </div>
          <section className="info-panel" id="payment-options">
            <h2>Paying for an upgrade yourself</h2>
            <p>Ask for a written quote so you can compare costs and warranties. If an installer or finance provider offers instalments, check the full amount payable, who provides the finance and the terms before you decide. You can check the firm on the <a href="https://register.fca.org.uk/">FCA register</a>.</p>
          </section>
        </div>
      </div>
      <Callout title="Want help finding the right scheme?" detail="Tell us about your home and the work you’re considering." href="/contact?service=funding" />
    </>
  );
}
