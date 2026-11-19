"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { company, propertyTypes, quotationServices, tenureTypes } from "@/lib/site-content";
import { GreenSelect } from "./green-select";

type EnquiryResponse = { reference?: string; error?: string; field?: string };

export function EnquirySuccess({ reference, focus = false }: { reference: string; focus?: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focus) heading.current?.focus();
  }, [focus]);

  return (
    <div className="form-card form-success">
      <div className="thankyou-icon"><Check size={26} aria-hidden /></div>
      <h2 ref={heading} tabIndex={-1}>We’ve received your quotation request</h2>
      <p>We’ll use the contact details you provided to prepare your free quotation and discuss the next step.</p>
      <p className="reference">Your reference is <strong>{reference}</strong>.</p>
      <div className="content-actions"><a className="button button--outline" href="/services">Explore services</a></div>
    </div>
  );
}

export function EnquiryForm({ initialService, initialError, available }: {
  initialService: string;
  initialError?: boolean;
  available: boolean;
}) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(initialError ? "We couldn’t send your quotation request. Check your details and try again." : "");
  const [reference, setReference] = useState("");
  const [invalidSelection, setInvalidSelection] = useState("");
  const attempt = useRef<{ id: string; payload: string } | null>(null);
  const errorBox = useRef<HTMLParagraphElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!available || submitting) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
    const missingSelection = ["service", "property", "tenure"].find((name) => !fields[name]);
    if (missingSelection) {
      setInvalidSelection(missingSelection);
      setError("Please choose an option for each required selection.");
      window.requestAnimationFrame(() => document.getElementById(missingSelection)?.focus());
      return;
    }
    setInvalidSelection("");
    const payload = JSON.stringify(fields);
    if (attempt.current?.payload !== payload) {
      attempt.current = { id: crypto.randomUUID(), payload };
    }
    setError("");
    setSubmitting(true);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...fields, requestId: attempt.current.id }),
      });
      const result: EnquiryResponse = await response.json();
      if (response.ok && result.reference) {
        setReference(result.reference);
        return;
      }
      setError(result.error ?? "We couldn’t send your quotation request. Please try again.");
      const field = result.field && ["service", "property", "tenure"].includes(result.field)
        ? document.getElementById(result.field)
        : result.field ? form.elements.namedItem(result.field) : null;
      if (result.field && ["service", "property", "tenure"].includes(result.field)) setInvalidSelection(result.field);
      if (field instanceof HTMLElement) window.requestAnimationFrame(() => field.focus());
      else window.requestAnimationFrame(() => errorBox.current?.focus());
    } catch {
      setError("We couldn’t connect. Please try again.");
      window.requestAnimationFrame(() => errorBox.current?.focus());
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) return <EnquirySuccess reference={reference} focus />;

  return (
    <section className="form-card" aria-labelledby="enquiry-heading">
      <h2 id="enquiry-heading">Your details</h2>
      <p className="form-help" id="enquiry-help"><span className="required-mark" aria-hidden="true">*</span> Required fields. Fields marked optional can be left blank.</p>
      {!available && <p className="form-status" id="booking-status" role="status">Online requests are temporarily unavailable. Please email us to request your quotation. <a href={"mailto:" + company.email}>{company.email}</a></p>}
      <form method="post" action="/api/enquiries" aria-describedby={available ? "enquiry-help" : "enquiry-help booking-status"} onSubmit={handleSubmit}>
        <fieldset className="quote-form" disabled={!available || submitting}>
          <legend className="visually-hidden">Quotation request</legend>
          <div className="form-pair">
            <div className="field">
              <label htmlFor="name">Full name <span className="required-mark" aria-hidden="true">*</span></label>
              <input required id="name" name="name" autoComplete="name" minLength={2} maxLength={120} />
            </div>
            <div className="field">
              <label htmlFor="phone">Your phone number <span className="required-mark" aria-hidden="true">*</span></label>
              <input required id="phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" minLength={10} maxLength={30} />
            </div>
          </div>
          <div className="form-pair">
            <div className="field">
              <label htmlFor="email">Email address <span>(optional)</span></label>
              <input id="email" name="email" type="email" autoComplete="email" maxLength={254} />
            </div>
            <div className="field">
              <label htmlFor="postcode">Installation postcode <span className="required-mark" aria-hidden="true">*</span></label>
              <input required id="postcode" name="postcode" autoComplete="postal-code" autoCapitalize="characters" spellCheck={false} maxLength={12} placeholder="e.g. B23 6EP" />
            </div>
          </div>
          <div className="field">
            <label id="service-label" htmlFor="service">What are you interested in? <span className="required-mark" aria-hidden="true">*</span></label>
            <GreenSelect id="service" name="service" labelId="service-label" placeholder="Choose an option" options={quotationServices} value={initialService} invalid={invalidSelection === "service"} onSelect={() => { setError(""); setInvalidSelection(""); }} />
          </div>
          <div className="form-pair">
            <div className="field">
              <label id="property-label" htmlFor="property">Property type <span className="required-mark" aria-hidden="true">*</span></label>
              <GreenSelect id="property" name="property" labelId="property-label" placeholder="Choose property type" options={propertyTypes} value="" invalid={invalidSelection === "property"} onSelect={() => { setError(""); setInvalidSelection(""); }} />
            </div>
            <div className="field">
              <label id="tenure-label" htmlFor="tenure">Are you the owner or tenant? <span className="required-mark" aria-hidden="true">*</span></label>
              <GreenSelect id="tenure" name="tenure" labelId="tenure-label" placeholder="Choose tenure type" options={tenureTypes} value="" invalid={invalidSelection === "tenure"} onSelect={() => { setError(""); setInvalidSelection(""); }} />
            </div>
          </div>
          <div className="field">
            <label htmlFor="monthlyBill">Monthly electricity bill (£) <span>(optional)</span></label>
            <input id="monthlyBill" name="monthlyBill" type="number" min="0" max="99999.99" step="0.01" inputMode="decimal" placeholder="e.g. 85" />
          </div>
          <div className="field">
            <label htmlFor="notes">Anything else you’d like us to know? <span>(optional)</span></label>
            <textarea id="notes" name="notes" rows={3} maxLength={800} placeholder="Tell us a little about your plans." />
          </div>
          <div hidden><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
          <p className="form-note">We’ll use your details to prepare your quotation. Read our <a href="/privacy" target="_blank" rel="noopener">privacy notice<span className="visually-hidden"> (opens in a new tab)</span></a>.</p>
          {error && <p className="form-error" role="alert" tabIndex={-1} ref={errorBox}>{error}</p>}
          <button className="button button--dark form-submit" type="submit" disabled={submitting} aria-busy={submitting}>
            {submitting ? "Sending…" : "Get my quotation"} <ArrowUpRight size={18} aria-hidden />
          </button>
        </fieldset>
      </form>
    </section>
  );
}
