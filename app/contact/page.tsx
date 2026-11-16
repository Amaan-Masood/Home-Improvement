import type { Metadata } from "next";
import { MapPin, Phone } from "lucide-react";
import { Breadcrumb } from "@/components/site-shell";
import { EnquiryForm, EnquirySuccess } from "@/components/enquiry-form";
import { company, enquiryOptions } from "@/lib/grants4";

export const metadata: Metadata = {
  title: "Request a Free Home Energy Assessment",
  description: "Ask Grants4 about solar, battery storage, heat pumps, insulation and home energy grants in Birmingham and the West Midlands.",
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
          <p className="eyebrow">Free initial assessment</p>
          <h1>Let’s talk about your property</h1>
          <p>Tell us where you’re based and what you’d like to improve. We’ll call to discuss your options and explain what happens next.</p>
        </div>
        {onlineEnquiries ? (
          reference
            ? <EnquirySuccess reference={reference} />
            : <EnquiryForm initialService={service?.value ?? ""} initialError={params.error === "1"} />
        ) : (
          <section className="form-card" aria-labelledby="phone-heading">
            <h2 id="phone-heading">Request an assessment by phone</h2>
            <p className="form-help">Call Grants4 to discuss your property and arrange an initial assessment.</p>
            <div className="content-actions">
              <a className="button button--dark" href={company.phoneHref}>
                <Phone size={18} aria-hidden /> Call {company.phone}
              </a>
            </div>
          </section>
        )}
        <div className="contact-methods">
          <div className="contact-method">
            <span className="contact-icon"><Phone size={21} aria-hidden /></span>
            <div><p>Prefer to call?</p><a href={company.phoneHref}>{company.phone}</a></div>
          </div>
          <div className="contact-method">
            <span className="contact-icon"><MapPin size={21} aria-hidden /></span>
            <div><p>Based in</p><a href="/areas">Birmingham &amp; West Midlands</a></div>
          </div>
        </div>
      </section>
    </div>
  );
}
