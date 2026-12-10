import type { Metadata } from "next";
import { Breadcrumb, Callout, FAQList } from "@/components/site-shell";
import { StructuredData } from "@/components/structured-data";
import { faqs } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Find answers about free home assessments, grant eligibility, solar installation, battery storage and quotes.",
  alternates: { canonical: "/faq" },
};

export default function FAQPage() {
  return (
    <>
      <StructuredData data={{
        "@type": "FAQPage",
        mainEntity: faqs.map(({ question, answer }) => ({
          "@type": "Question",
          name: question,
          acceptedAnswer: { "@type": "Answer", text: answer },
        })),
      }} />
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
