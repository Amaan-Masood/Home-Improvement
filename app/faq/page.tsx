import type { Metadata } from "next";
import { Breadcrumb, Callout, FAQList } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Find answers about Grants4 assessments, grants, installer referrals, solar batteries, areas we cover and quotes.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return (
    <>
      <div className="site-width">
        <Breadcrumb items={[{ label: "FAQs" }]} />
        <header className="page-heading">
          <h1>Frequently asked questions</h1>
          <p>Find out what to expect before requesting an assessment, checking your funding options or choosing an installer.</p>
        </header>
        <section className="page-content faq-page" aria-label="Frequently asked questions"><FAQList /></section>
      </div>
      <Callout title="Still have a question?" detail="Tell us what you’d like to know about your property or a particular upgrade." />
    </>
  );
}
