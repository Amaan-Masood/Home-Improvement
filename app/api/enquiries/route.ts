import { neon } from "@neondatabase/serverless";
import { company, enquiryOptions } from "@/lib/grants4";

export const runtime = "nodejs";

const maximumRequestLength = 8000;
const validServices = new Set(enquiryOptions.map(({ value }) => value));
const validPropertyTypes = new Set(["homeowner", "tenant", "landlord", "business"]);

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  const wantsJson = contentType.startsWith("application/json");
  const fieldsFromForm = contentType.startsWith("application/x-www-form-urlencoded");

  function fail(error: string, status = 400, field?: string) {
    if (wantsJson || !fieldsFromForm) {
      return Response.json({ error, field }, { status, headers: { "Cache-Control": "no-store" } });
    }
    return new Response(null, {
      status: 303,
      headers: { Location: "/contact?error=1", "Cache-Control": "no-store" },
    });
  }

  if (request.headers.get("sec-fetch-site") === "cross-site") {
    return fail("Please submit the form from the Grants4 website.", 403);
  }
  if (!wantsJson && !fieldsFromForm) return fail("Unsupported request format.", 415);
  if (Number(request.headers.get("content-length")) > maximumRequestLength) {
    return fail("Please shorten your message.", 413, "notes");
  }

  let fields: Record<string, unknown>;
  try {
    const body = await request.text();
    if (body.length > maximumRequestLength) return fail("Please shorten your message.", 413, "notes");
    const parsed = wantsJson ? JSON.parse(body) : Object.fromEntries(new URLSearchParams(body));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fail("The enquiry could not be read.");
    fields = parsed;
  } catch {
    return fail("The enquiry could not be read.");
  }

  function getField(key: string) {
    const value = fields[key];
    return typeof value === "string" ? value.trim() : "";
  }

  const name = getField("name");
  const phone = getField("phone").replace(/[().\s-]/g, "");
  const email = getField("email");
  const postcode = getField("postcode").replace(/\s+/g, "").toUpperCase();
  const service = getField("service");
  const property = getField("property");
  const notes = getField("notes");
  const requestId = getField("requestId");
  if (getField("website")) return fail("The enquiry could not be submitted.");
  if (!name || name.length > 120) return fail("Enter your full name.", 400, "name");
  if (!/^\+?\d{10,15}$/.test(phone)) return fail("Enter a valid phone number.", 400, "phone");
  if (email && (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) {
    return fail("Enter a valid email address or leave it blank.", 400, "email");
  }
  if (!/^(GIR0AA|[A-Z]{1,2}\d[A-Z\d]?\d[A-Z]{2})$/.test(postcode)) {
    return fail("Enter a full UK postcode, for example B23 6EP.", 400, "postcode");
  }
  if (!validServices.has(service)) return fail("Choose the service you’re interested in.", 400, "service");
  if (property && !validPropertyTypes.has(property)) return fail("Choose a property type or leave it blank.", 400, "property");
  if (notes.length > 800) return fail("Keep your notes to 800 characters or fewer.", 400, "notes");
  if (requestId && !/^[a-f\d]{8}-[a-f\d]{4}-4[a-f\d]{3}-[89ab][a-f\d]{3}-[a-f\d]{12}$/i.test(requestId)) {
    return fail("Please reload the page and submit your enquiry again.");
  }

  const id = requestId.toLowerCase() || crypto.randomUUID();

  const databaseUrl = process.env.DATABASE_URL?.trim();
  if (!databaseUrl) {
    return fail("Please call " + company.phone + " to request an assessment.", 503);
  }

  try {
    const sql = neon(databaseUrl);
    await sql.query(
      "INSERT INTO enquiries (id, name, phone, email, postcode, service, property, notes) " +
        "VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO NOTHING",
      [id, name, phone, email || null, postcode.slice(0, -3) + " " + postcode.slice(-3),
        service, property || null, notes || null],
    );
  } catch {
    console.error("Unable to record Grants4 enquiry.");
    return fail("We couldn’t save your enquiry. Please try again or call " + company.phone + ".", 503);
  }

  const reference = id.slice(0, 8).toUpperCase();
  return wantsJson
    ? Response.json({ reference }, { status: 201, headers: { "Cache-Control": "no-store" } })
    : new Response(null, { status: 303, headers: { Location: "/contact?received=" + reference, "Cache-Control": "no-store" } });
}
