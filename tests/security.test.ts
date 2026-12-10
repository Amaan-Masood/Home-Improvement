import test from "node:test";
import assert from "node:assert/strict";
import { handleEnquiry, type EnquiryDelivery } from "../lib/enquiry-handler";
import { validateEnquiry } from "../lib/enquiry-validation";
import { contentSecurityPolicy } from "../lib/security-headers";
import { formatEnquiryEmail, sendEnquiryEmail } from "../lib/enquiry-email";

const allowedOrigins = ["https://example.com"];

const valid = {
  name: "O'Connor", phone: "07700 900123", email: "qa@example.com", postcode: "b23 6ep",
  service: "solar-panels", property: "house", tenure: "owner",
  monthlyBill: "85.50", notes: "Please call tomorrow.",
  requestId: "d3fe4d1f-0543-4bd8-b891-e76b898a5f37",
};
function request(body: unknown, headers: Record<string, string> = {}) {
  return new Request("https://example.com/api/enquiries", {
    method: "POST", body: typeof body === "string" ? body : JSON.stringify(body),
    headers: { Origin: "https://example.com", "Content-Type": "application/json", ...headers },
  });
}
test("valid quotation normalizes fields and retains the applicant's tenure", () => {
  const result = validateEnquiry(valid);
  assert.equal(result.name, "O'Connor");
  assert.equal(result.postcode, "B23 6EP");
  assert.equal(result.phone, "07700900123");
  assert.match(result.notes!, /Private Owner/);
  assert.match(result.notes!, /£85.50/);
});
test("private tenant and every property option work", () => {
  for (const property of ["house", "bungalow", "flat-maisonette"]) {
    assert.match(validateEnquiry({ ...valid, property, tenure: "tenant" }).notes!, /Private Tenant/);
  }
});
test("a missing tenure cannot bypass required quotation choices", () => {
  const { tenure, ...old } = valid;
  assert.throws(() => validateEnquiry({ ...old, property: "homeowner" }));
  assert.throws(() => validateEnquiry({ ...valid, service: "battery-storage" }));
});
test("rejects type confusion, unknown fields, malformed fixed choices and controls", () => {
  for (const patch of [
    { name: { "$ne": "" } }, { service: "' OR 1=1 --" }, { property: "castle" },
    { tenure: "admin" }, { postcode: "../etc/passwd" }, { email: "a@b.com\r\nBcc:x@y.com" },
    { phone: "07700abc900123" }, { monthlyBill: "-1" }, { monthlyBill: "Infinity" },
    { notes: "x".repeat(801) }, { name: "\u0000Alice" }, { requestId: "anything" },
    { admin: "true" }, { website: "bot.example" },
  ]) assert.throws(() => validateEnquiry({ ...valid, ...patch }));
});
test("SQL and HTML syntax in free text is passed only as text data", async () => {
  const text = "'; DROP TABLE enquiries; -- <script>alert(1)</script>";
  let captured = "";
  const deliver: EnquiryDelivery = async (data) => { captured = data.notes!; return "accepted"; };
  const response = await handleEnquiry(request({ ...valid, notes: text }), deliver, allowedOrigins);
  assert.equal(response.status, 202);
  assert.ok(captured.includes(text));
  assert.ok(!(await response.text()).includes("<script>"));
  const message = formatEnquiryEmail(validateEnquiry({ ...valid, notes: text }), allowedOrigins[0]);
  assert.ok(message.text.includes(text));
  assert.match(message.html, /&lt;script&gt;/);
  assert.ok(!message.html.includes("<script>"));
});
test("cross-site requests and missing origin signals never reach email delivery", async () => {
  let calls = 0;
  const deliver: EnquiryDelivery = async () => { calls++; return "accepted"; };
  assert.equal((await handleEnquiry(request(valid, { Origin: "https://evil.example" }), deliver, allowedOrigins)).status, 403);
  assert.equal((await handleEnquiry(request(valid, { "Sec-Fetch-Site": "cross-site" }), deliver, allowedOrigins)).status, 403);
  const missing = request(valid);
  missing.headers.delete("Origin");
  assert.equal((await handleEnquiry(missing, deliver, allowedOrigins)).status, 403);
  assert.equal(calls, 0);
});
test("rejects oversized streams without a Content-Length and malformed JSON", async () => {
  const deliver: EnquiryDelivery = async () => { assert.fail("Delivery called"); };
  assert.equal((await handleEnquiry(request("é".repeat(5000)), deliver, allowedOrigins)).status, 413);
  assert.equal((await handleEnquiry(request("{"), deliver, allowedOrigins)).status, 400);
  assert.equal((await handleEnquiry(request("x", { "Content-Type": "text/plain" }), deliver, allowedOrigins)).status, 415);
});
test("duplicate form fields are rejected", async () => {
  const deliver: EnquiryDelivery = async () => { assert.fail("Delivery called"); };
  const r = request("name=Alice&name=Bob", { "Content-Type": "application/x-www-form-urlencoded" });
  assert.equal((await handleEnquiry(r, deliver, allowedOrigins)).status, 303);
});
test("delivery outcomes preserve rate-limit status and error privacy", async () => {
  for (const [outcome, status] of [["accepted", 202], ["limited", 429]] as const) {
    const response = await handleEnquiry(request(valid), async () => outcome, allowedOrigins);
    assert.equal(response.status, status);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    if (status === 429) assert.equal(response.headers.get("Retry-After"), "900");
  }
  const result = await handleEnquiry(request(valid), async () => { throw Error("provider secret"); }, allowedOrigins);
  assert.equal(result.status, 503);
  assert.ok(!(await result.text()).includes("secret"));
});
test("email retries use the same key and require an acknowledgement from the configured provider", async (context) => {
  const transport = context.mock.method(globalThis, "fetch", async () => new Response('{"id":"test-receipt"}'));
  const data = validateEnquiry(valid);
  const config = { apiKey: "mock", from: "from@example.com", to: "staff@example.com", siteOrigin: allowedOrigins[0] };
  await sendEnquiryEmail(data, config);
  await sendEnquiryEmail(data, config);
  for (const call of transport.mock.calls) {
    const [endpoint, options] = call.arguments as unknown as [string, RequestInit];
    assert.equal(endpoint, "https://api.resend.com/emails");
    assert.deepEqual(JSON.parse(String(options.body)).to, [config.to]);
    assert.equal(new Headers(options.headers).get("Idempotency-Key"), "website-quotation/" + data.id);
  }
  assert.equal(transport.mock.callCount(), 2);
  transport.mock.mockImplementationOnce(async () => new Response("provider unavailable", { status: 503 }));
  await assert.rejects(sendEnquiryEmail(data, config));
  transport.mock.mockImplementationOnce(async () => new Response("{}"));
  await assert.rejects(sendEnquiryEmail(data, config));
});
test("strict production CSP contains a nonce and denies unsafe script execution", () => {
  const csp = contentSecurityPolicy("abc123");
  assert.ok(csp.includes("'nonce-abc123'"));
  assert.ok(csp.includes("object-src 'none'"));
  assert.ok(csp.includes("frame-ancestors 'none'"));
  assert.ok(!csp.split(";").find(x => x.trim().startsWith("script-src"))!.includes("unsafe"));
});
