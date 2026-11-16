import type { Metadata } from "next";
import { MapPin } from "lucide-react";
import { Breadcrumb, Callout } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Areas We Cover",
  description: "Ask Grants4 about home energy upgrades in Birmingham and across the West Midlands. Service and installer availability vary by postcode.",
  alternates: { canonical: "/areas" },
};

const areas = ["Birmingham", "Solihull", "Dudley", "Sandwell", "Walsall", "Wolverhampton", "Coventry", "Sutton Coldfield", "West Bromwich"];

export default function AreasPage() {
  return (
    <>
      <div className="site-width">
        <Breadcrumb items={[{ label: "Areas we cover" }]} />
        <header className="page-heading">
          <p className="eyebrow">Local coverage</p>
          <h1>Birmingham &amp; the West Midlands</h1>
          <p>We’re based in Birmingham. Please include your postcode in your enquiry so we can check which services and installers are available around you.</p>
        </header>
        <section className="page-content">
          <header className="section-heading"><h2>Enquiries across the region</h2></header>
          <ul className="area-list">{areas.map((area) => <li key={area}><MapPin size={21} aria-hidden />{area}</li>)}</ul>
          <div className="info-panel">
            <h2>Nearby?</h2>
            <p>Send us your postcode and the upgrade you’re considering. We’ll confirm whether we can arrange an assessment for your address.</p>
          </div>
        </section>
      </div>
      <Callout title="Check availability for your postcode" detail="Share your location and tell us what you’d like to improve." />
    </>
  );
}
