import type { Metadata } from "next";
import { Breadcrumb } from "@/components/site-shell";
import { company } from "@/lib/grants4";

export const metadata: Metadata = { title: "Privacy Notice", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <div className="site-width">
      <Breadcrumb items={[{ label: "Privacy notice" }]} />
      <header className="page-heading">
        <h1>Privacy notice</h1>
        <p>How {company.legalName}, trading as {company.brand}, uses the information you provide when you get in touch.</p>
      </header>
      <div className="page-content copy-stack">
        <h2>What we collect</h2>
        <p>The enquiry form asks for your name, phone number, postcode and the service you are interested in. You can also provide an email address, property type and details of your enquiry. Please leave out financial details, benefit information and documents from the form.</p>
        <h2>Why we use it</h2>
        <p>We use your details to respond, discuss a possible upgrade and arrange a suitable assessment. We do this to take steps you ask us to take before an agreement, or for our legitimate interests in responding to and managing enquiries.</p>
        <h2>Who can access it</h2>
        <p>Our website hosting provider stores web enquiries for us. If arranging the next step involves an installer, we’ll discuss the referral with you before passing over the details needed for the assessment or quote.</p>
        <h2>How long we keep it</h2>
        <p>We keep enquiries for as long as needed to respond and follow up. We may keep related communications for longer where needed to manage work, resolve an issue or meet a legal obligation.</p>
        <h2>Your rights</h2>
        <p>You can ask us for access, correction or deletion of your information, or ask us to restrict or stop certain uses. Data portability may also apply. You can complain to the <a href="https://ico.org.uk/make-a-complaint/">Information Commissioner’s Office</a>.</p>
        <h2>Contact</h2>
        <p>For a privacy request, call <a href={company.phoneHref}>{company.phone}</a> or write to {company.legalName}, {company.address}.</p>
      </div>
    </div>
  );
}
