import type { Metadata } from "next";
import { Breadcrumb } from "@/components/site-shell";
import { company } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Home Improvement Services Ltd handles quotation enquiries, protects your details and responds to privacy requests.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="site-width">
      <Breadcrumb items={[{ label: "Privacy notice" }]} />
      <header className="page-heading">
        <h1>Privacy notice</h1>
        <p>How {company.brand} uses the information you provide when you get in touch.</p>
      </header>
      <div className="page-content copy-stack">
        <h2>Who is responsible</h2>
        <p>{company.brand} is the controller of the personal information you send through this website.</p>
        <h2>What we collect</h2>
        <p>The booking form asks for your name, phone number, postcode and the upgrade you’re considering. You can also provide an email address, property type, owner or tenant status, approximate monthly electricity bill and details of your plans. Keep payment information, benefit details and documents out of the form.</p>
        <h2>Why we use it</h2>
        <p>We use your details to respond, discuss a possible upgrade and arrange your free assessment. We do this to take steps you ask us to take before an agreement, or for our legitimate interests in responding to and managing enquiries.</p>
        <h2>Who can access it</h2>
        <p>Our hosting provider runs the website. Our email delivery and mailbox providers route your quotation request to our authorised quotations team, who handle it by email. If you choose to contact us through WhatsApp, its own privacy terms also apply. Where an installer helps with an upgrade, we’ll discuss the next step with you and share the details needed to arrange the work.</p>
        <h2>Website security</h2>
        <p>We use short-lived submission counters to protect the form from abuse. Our hosting and email providers may keep access or delivery logs. See our <a href="/cookies">cookie notice</a> for information about browser storage.</p>
        <h2>How long we keep it</h2>
        <p>We keep enquiries for as long as needed to respond and follow up. We may keep related communications for longer where needed to manage work, resolve an issue or meet a legal obligation.</p>
        <h2>Your rights</h2>
        <p>You can ask us for access, correction, deletion or restriction of your information, and object to processing based on legitimate interests. Data portability may apply. You can also <a href="https://ico.org.uk/make-a-complaint/">complain to the Information Commissioner’s Office</a>.</p>
        <h2>Do I have to provide the information?</h2>
        <p>We need the required form details to respond to your quotation request. Email, your electricity bill and additional notes are optional. We do not make solely automated decisions about your enquiry that have legal or similarly significant effects.</p>
        <h2>Contact</h2>
        <p>For a privacy request, email <a href={"mailto:" + company.email}>{company.email}</a> or write to {company.brand}, {company.address}.</p>
      </div>
    </div>
  );
}
