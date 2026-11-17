import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/site-shell";
import { EnquiryForm, EnquirySuccess } from "@/components/enquiry-form";
import { assessmentLabel, company, enquiryOptions } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Book a Free Home Energy Assessment",
  description: "Book a free assessment for solar installation, battery storage, heat pumps, insulation and funding in Birmingham and the West Midlands.",
  alternates: { canonical: "/contact" },
};

type ContactParams = { service?: string; received?: string; error?: string };

export default async function ContactPage({ searchParams }: { searchParams: Promise<ContactParams> }) {
  const params = await searchParams;
  const onlineEnquiries = Boolean(process.env.DATABASE_URL?.trim());
  const service = enquiryOptions.find(({ value }) => value === params.service);
  const reference = typeof params.received === "string" && /^[A-F0-9]{8}$/.test(params.received) ? params.received : "";
  return (
    <div className="site-width">
      <Breadcrumb items={[{ label: "Contact" }]} />
      <section className="contact-layout">
        <div className="contact-intro">
          <h1>{assessmentLabel}</h1>
          <p>Tell us about your property and the upgrades you’re considering. We’ll use your details to get in touch and arrange a time for your assessment.</p>
        </div>
        {onlineEnquiries && reference ? (
          <EnquirySuccess reference={reference} />
        ) : (
          <EnquiryForm
            initialService={service?.value ?? ""}
            initialError={params.error === "1"}
            available={onlineEnquiries}
          />
        )}
        <div className="contact-methods">
          <div className="contact-method">
            <span className="contact-icon"><Phone size={21} aria-hidden="true" /></span>
            <div><p>Call us</p><a href={company.phoneHref}>{company.phone}</a></div>
          </div>
          <div className="contact-method">
            <span className="contact-icon"><MapPin size={21} aria-hidden /></span>
            <div><p>Areas we cover</p><a href="/areas">Birmingham &amp; the West Midlands</a></div>
          </div>
        </div>
      </section>
    </div>
  );
}
