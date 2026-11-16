"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { company, enquiryOptions } from "@/lib/grants4";

type EnquiryResponse = { reference?: string; error?: string; field?: string };

export function EnquirySuccess({ reference, focus = false }: { reference: string; focus?: boolean }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (focus) heading.current?.focus();
  }, [focus]);

  return (
    <div className="form-card form-success">
      <div className="thankyou-icon"><Check size={26} aria-hidden /></div>
      <h2 ref={heading} tabIndex={-1}>We’ve received your enquiry</h2>
      <p>Thanks for getting in touch. Grants4 will use the contact details you provided to discuss your assessment.</p>
      <p className="reference">Your reference is <strong>{reference}</strong>.</p>
      <div className="content-actions"><a className="button button--outline" href="/services">Explore services</a></div>
    </div>
  );
}

export function EnquiryForm({ initialService, initialError }: { initialService: string; initialError?: boolean }) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(initialError ? "We couldn’t submit your enquiry. Please check your details and try again." : "");
  const [reference, setReference] = useState("");
  const attempt = useRef<{ id: string; payload: string } | null>(null);
  const errorBox = useRef<HTMLParagraphElement>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    const form = event.currentTarget;
    const fields = Object.fromEntries(new FormData(form));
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
      setError(result.error ?? "We couldn’t submit your enquiry. Please try again.");
      const field = result.field ? form.elements.namedItem(result.field) : null;
      if (field instanceof HTMLElement) field.focus();
      else window.requestAnimationFrame(() => errorBox.current?.focus());
    } catch {
      setError("We couldn’t connect. Please try again or call " + company.phone + ".");
      window.requestAnimationFrame(() => errorBox.current?.focus());
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) return <EnquirySuccess reference={reference} focus />;

  return (
    <section className="form-card" aria-labelledby="enquiry-heading">
      <h2 id="enquiry-heading">Request an assessment</h2>
      <p className="form-help" id="enquiry-help">Fields marked optional can be left blank.</p>
      <form className="quote-form" method="post" action="/api/enquiries" aria-describedby="enquiry-help" onSubmit={handleSubmit}>
        <div className="form-pair">
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input required id="name" name="name" autoComplete="name" maxLength={120} />
          </div>
          <div className="field">
            <label htmlFor="phone">Phone number</label>
            <input required id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} />
          </div>
        </div>
        <div className="form-pair">
          <div className="field">
            <label htmlFor="email">Email address <span>(optional)</span></label>
            <input id="email" name="email" type="email" autoComplete="email" maxLength={254} />
          </div>
          <div className="field">
            <label htmlFor="postcode">Property postcode</label>
            <input required id="postcode" name="postcode" autoComplete="postal-code" autoCapitalize="characters" spellCheck={false} maxLength={12} placeholder="e.g. B23 6EP" />
          </div>
        </div>
        <div className="field">
          <label htmlFor="service">What are you interested in?</label>
          <select required id="service" name="service" defaultValue={initialService}>
            <option value="" disabled>Choose an option</option>
            {enquiryOptions.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="property">Property type <span>(optional)</span></label>
          <select id="property" name="property" defaultValue="">
            <option value="">Choose a property type</option>
            <option value="homeowner">Home I own</option>
            <option value="tenant">Home I rent</option>
            <option value="landlord">Property I let</option>
            <option value="business">Business premises</option>
          </select>
        </div>
        <div className="field">
          <label htmlFor="notes">Anything else you’d like us to know? <span>(optional)</span></label>
          <textarea id="notes" name="notes" rows={3} maxLength={800} placeholder="Tell us a little about your plans." />
        </div>
        <div hidden><label htmlFor="website">Website</label><input id="website" name="website" tabIndex={-1} autoComplete="off" /></div>
        <p className="form-note">We’ll use your details to follow up on your enquiry. Read our <a href="/privacy" target="_blank" rel="noopener">privacy notice<span className="visually-hidden"> (opens in a new tab)</span></a>.</p>
        {error && <p className="form-error" role="alert" tabIndex={-1} ref={errorBox}>{error}</p>}
        <button className="button button--dark form-submit" type="submit" disabled={submitting}>
          {submitting ? "Sending…" : "Send my enquiry"} <ArrowUpRight size={18} aria-hidden />
        </button>
      </form>
    </section>
  );
}
