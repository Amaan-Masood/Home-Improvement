import type { Metadata } from "next";
import { Breadcrumb } from "@/components/site-shell";
import { company } from "@/lib/site-content";

export const metadata: Metadata = { title: "Privacy Notice", alternates: { canonical: "/privacy" } };

export default function PrivacyPage() {
  return (
    <div className="site-width">
      <Breadcrumb items={[{ label: "Privacy notice" }]} />
      <header className="page-heading">
        <h1>Privacy notice</h1>
        <p>How {company.brand} uses the information you provide when you get in touch.</p>
      </header>
      <div className="page-content copy-stack">
        <h2>What we collect</h2>
        <p>The booking form asks for your name, phone number, postcode and the upgrade you’re considering. You can also provide an email address, property type, owner or tenant status, approximate monthly electricity bill and details of your plans. Keep payment information, benefit details and documents out of the form.</p>
        <h2>Why we use it</h2>
        <p>We use your details to respond, discuss a possible upgrade and arrange your free assessment. We do this to take steps you ask us to take before an agreement, or for our legitimate interests in responding to and managing enquiries.</p>
        <h2>Who can access it</h2>
        <p>Our website and database providers process enquiries for us. Where a certified partner helps with an upgrade, we’ll discuss the next step with you and share the details needed to arrange the work.</p>
        <h2>Website security</h2>
        <p>We use hashed network identifiers to limit automated form submissions. Security records older than 24 hours are removed when the form is next used.</p>
        <h2>How long we keep it</h2>
        <p>We keep enquiries for as long as needed to respond and follow up. We may keep related communications for longer where needed to manage work, resolve an issue or meet a legal obligation.</p>
        <h2>Your rights</h2>
        <p>You can ask us for access, correction or deletion of your information, or ask us to restrict or stop certain uses. Data portability may also apply. You can complain to the Information Commissioner’s Office.</p>
        <h2>Contact</h2>
        <p>For a privacy request, email <a href={"mailto:" + company.email}>{company.email}</a> or write to {company.brand}, {company.address}.</p>
      </div>
    </div>
  );
}
