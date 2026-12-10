import type { Enquiry } from "./enquiry-validation";
import { company, propertyTypes, quotationServices } from "./site-content";

const mailbox = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i;
const htmlEntities: Record<string, string> = {
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => htmlEntities[character]);
}

export function formatEnquiryEmail(data: Enquiry, siteOrigin: string) {
  const reference = data.id.slice(0, 8).toUpperCase();
  const service = quotationServices.find(({ value }) => value === data.service)?.label ?? data.service;
  const property = propertyTypes.find(({ value }) => value === data.property)?.label ?? data.property;
  const details = [
    ["Service requested", service],
    ["Full name", data.name],
    ["Phone", data.phone],
    ["Email", data.email],
    ["Installation postcode", data.postcode],
    ["Property type", property],
    ["Tenure, electricity bill and notes", data.notes],
  ].filter((row): row is [string, string] => Boolean(row[1]));
  const subject = "New website quotation request | " + reference;
  const text = [
    company.brand, "New quotation request", "Reference: " + reference, "",
    ...details.map(([label, value]) => label + ": " + value), "",
    "For the quotations team. Handle customer information confidentially.",
  ].join("\n");
  const rows = details.map(([label, value]) => `
    <tr>
      <th scope="row" align="left" valign="top" style="padding:10px 10px 10px 0;border-bottom:1px solid #e4ebe5;width:40%">${escapeHtml(label)}</th>
      <td valign="top" style="padding:10px 0;border-bottom:1px solid #e4ebe5;overflow-wrap:anywhere">${escapeHtml(value).replace(/\r\n?|\n/g, "<br>")}</td>
    </tr>`).join("");
  const html = `<!doctype html>
<html lang="en-GB"><body style="margin:0;padding:20px 12px;background:#eef3ed;color:#183326;font:15px Arial,sans-serif">
  <div style="max-width:620px;margin:auto;background:#fff;border:1px solid #dce5db">
    <div style="padding:22px 24px;background:#183326;color:#fff">
      <img src="${escapeHtml(siteOrigin)}/brand-icon.png" width="42" height="42" alt="" style="vertical-align:middle;margin-right:10px">
      <strong>${escapeHtml(company.brand)}</strong>
    </div>
    <div style="padding:24px">
      <h1 style="margin:0 0 8px;font-size:26px">New quotation request</h1>
      <p style="margin:0 0 18px">Reference: <strong>${escapeHtml(reference)}</strong></p>
      <table style="width:100%;border-collapse:collapse;table-layout:fixed">${rows}</table>
      <p style="margin:20px 0 0;font-size:13px;color:#486051">For the quotations team. Handle customer information confidentially.</p>
    </div>
  </div>
</body></html>`;
  return { subject, text, html };
}

export function getEnquiryEmailConfig(siteOrigin: string) {
  if (process.env.ENQUIRIES_ENABLED !== "1" || !siteOrigin.startsWith("https://")) return null;
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.ENQUIRY_EMAIL_FROM?.trim();
  const to = process.env.ENQUIRY_EMAIL_TO?.trim() || company.email;
  if (!apiKey || !from || !mailbox.test(from) || !mailbox.test(to)) return null;
  return { apiKey, from, to, siteOrigin };
}

export async function sendEnquiryEmail(data: Enquiry, config: NonNullable<ReturnType<typeof getEnquiryEmailConfig>>) {
  const result = await fetch("https://api.resend.com/emails", {
    method: "POST",
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(3500),
    headers: {
      Authorization: "Bearer " + config.apiKey,
      "Content-Type": "application/json",
      "Idempotency-Key": "website-quotation/" + data.id,
    },
    body: JSON.stringify({
      from: company.brand + " <" + config.from + ">",
      to: [config.to],
      ...formatEnquiryEmail(data, config.siteOrigin),
    }),
  });
  if (!result.ok) {
    if (result.body) await result.body.cancel();
    console.error(JSON.stringify({ event: "quotation_email_provider_rejected", status: result.status }));
    throw new Error("Email provider rejected the request");
  }
  const receipt = await result.json();
  if (typeof receipt?.id !== "string" || !receipt.id) throw new Error("Email receipt unavailable");
}
