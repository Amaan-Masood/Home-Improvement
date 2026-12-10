import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/site-shell";
import { EnquiryForm, EnquirySuccess } from "@/components/enquiry-form";
import { quotationLabel, company, quotationServices } from "@/lib/site-content";
import { getEnquiryEmailConfig } from "@/lib/enquiry-email";
import { getSiteOrigin } from "@/lib/site-origin";

export const metadata: Metadata = {
  title: "Book a Free Home Energy Quotation",
  description: "Book a free quotation for solar installation, battery storage, heat pumps, insulation and funding in Birmingham and the West Midlands.",
  alternates: { canonical: "/contact" },
};

type ContactParams = { service?: string; received?: string; error?: string };

export default async function ContactPage({ searchParams }: { searchParams: Promise<ContactParams> }) {
  const params = await searchParams;
  const onlineEnquiries = Boolean(getEnquiryEmailConfig(getSiteOrigin()));
  const service = quotationServices.find(({ value }) => value === params.service);
  const reference = typeof params.received === "string" && /^[A-F0-9]{8}$/.test(params.received) ? params.received : "";
  return (
    <div className="site-width">
      <Breadcrumb items={[{ label: "Contact" }]} />
      <section className="contact-layout">
        <div className="contact-intro">
          <h1>{quotationLabel}</h1>
          <p>Tell us about your property and the upgrades you’re considering. We’ll use your details to get in touch and prepare your free quotation and discuss the next step.</p>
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
            <span className="contact-icon"><Mail size={21} aria-hidden="true" /></span>
            <div><p>Email us</p><a className="company-email" href={"mailto:" + company.email}>{company.email}</a></div>
          </div>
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
