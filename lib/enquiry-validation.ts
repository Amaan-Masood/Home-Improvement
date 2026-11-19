import { quotationServices, propertyTypes, tenureTypes } from "./site-content";

export class EnquiryError extends Error {
  constructor(message: string, public status = 400, public field?: string) {
    super(message);
  }
}

export type Enquiry = {
  id: string;
  name: string;
  phone: string;
  email: string | null;
  postcode: string;
  service: string;
  property: string | null;
  notes: string | null;
};

const fields = new Set([
  "name", "phone", "email", "postcode", "service", "property", "tenure",
  "monthlyBill", "notes", "requestId", "website",
]);
const services = new Set(quotationServices.map(({ value }) => value));
const properties = new Set(propertyTypes.map(({ value }) => value));
const tenures = new Set(tenureTypes.map(({ value }) => value));
const controlCharacters = /[\u0000-\u001f\u007f]/u;

export function validateEnquiry(input: unknown): Enquiry {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new EnquiryError("Check your quotation details.");
  }
  const values = input as Record<string, unknown>;
  for (const key of Object.keys(values)) {
    if (!fields.has(key) || typeof values[key] !== "string") {
      throw new EnquiryError("The form contains an unsupported field.");
    }
  }
  function value(key: string, limit: number, multiline = false) {
    const raw = values[key] ?? "";
    const text = (raw as string).normalize("NFC").trim();
    const checked = multiline ? text.replace(/[\r\n\t]/g, "") : text;
    if (text.length > limit || controlCharacters.test(checked)) {
      throw new EnquiryError("Check this field and its length.", 400, key);
    }
    return text;
  }

  if (value("website", 200)) throw new EnquiryError("Please try again.");
  const name = value("name", 120);
  if (name.length < 2 || !/[\p{L}\p{N}]/u.test(name)) {
    throw new EnquiryError("Enter your full name.", 400, "name");
  }
  const rawPhone = value("phone", 30);
  if (!/^\+?[0-9 ().-]+$/.test(rawPhone)) {
    throw new EnquiryError("Enter a valid phone number.", 400, "phone");
  }
  const phone = rawPhone.replace(/[(). -]/g, "");
  if (!/^\+?\d{10,15}$/.test(phone)) {
    throw new EnquiryError("Enter a valid phone number.", 400, "phone");
  }
  const email = value("email", 254);
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new EnquiryError("Enter a valid email address.", 400, "email");
  }
  const postcode = value("postcode", 12).replace(/ /g, "").toUpperCase();
  if (!/^(GIR0AA|[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2})$/.test(postcode)) {
    throw new EnquiryError("Enter a full UK postcode, for example B23 6EP.", 400, "postcode");
  }
  const service = value("service", 60);
  if (!services.has(service)) throw new EnquiryError("Choose a service.", 400, "service");
  const property = value("property", 30);
  const tenure = value("tenure", 20);
  if (!properties.has(property)) {
    throw new EnquiryError("Choose House, Bungalow or Flat/Maisonette.", 400, "property");
  }
  if (!tenures.has(tenure)) {
    throw new EnquiryError("Choose Private Owner or Private Tenant.", 400, "tenure");
  }
  const monthlyBill = value("monthlyBill", 8);
  if (monthlyBill && !/^\d{1,5}(?:\.\d{1,2})?$/.test(monthlyBill)) {
    throw new EnquiryError("Enter a monthly bill between £0 and £99,999.99.", 400, "monthlyBill");
  }
  const notes = value("notes", 800, true);
  const requestId = value("requestId", 36);
  if (requestId && !/^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(requestId)) {
    throw new EnquiryError("Reload the form and try again.");
  }
  const tenureLabel = tenureTypes.find(({ value }) => value === tenure)?.label;
  const bill = monthlyBill
    ? new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" }).format(Number(monthlyBill))
    : "";
  return {
    id: requestId.toLowerCase() || crypto.randomUUID(),
    name, phone, email: email || null,
    postcode: postcode.slice(0, -3) + " " + postcode.slice(-3),
    service, property: property || null,
    notes: [tenureLabel ? "Applicant tenure: " + tenureLabel : "", bill ? "Monthly electricity bill: " + bill : "", notes]
      .filter(Boolean).join("\n") || null,
  };
}
