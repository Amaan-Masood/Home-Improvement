import test from "node:test";
import assert from "node:assert/strict";
import { handleEnquiry, type EnquiryStore } from "../lib/enquiry-handler";
import { validateEnquiry } from "../lib/enquiry-validation";
import { contentSecurityPolicy } from "../lib/security-headers";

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
  const store: EnquiryStore = async (data) => { captured = data.notes!; return "saved"; };
  const response = await handleEnquiry(request({ ...valid, notes: text }), store, "127.0.0.1");
  assert.equal(response.status, 201);
  assert.ok(captured.includes(text));
  assert.ok(!(await response.text()).includes("<script>"));
});
test("cross-site requests and missing origin signals never reach storage", async () => {
  let calls = 0;
  const store: EnquiryStore = async () => { calls++; return "saved"; };
  assert.equal((await handleEnquiry(request(valid, { Origin: "https://evil.example" }), store, "a")).status, 403);
  assert.equal((await handleEnquiry(request(valid, { "Sec-Fetch-Site": "cross-site" }), store, "a")).status, 403);
  const missing = request(valid);
  missing.headers.delete("Origin");
  assert.equal((await handleEnquiry(missing, store, "a")).status, 403);
  assert.equal(calls, 0);
});
test("rejects oversized streams without a Content-Length and malformed JSON", async () => {
  const store: EnquiryStore = async () => { assert.fail("Storage called"); };
  assert.equal((await handleEnquiry(request("é".repeat(5000)), store, "a")).status, 413);
  assert.equal((await handleEnquiry(request("{"), store, "a")).status, 400);
  assert.equal((await handleEnquiry(request("x", { "Content-Type": "text/plain" }), store, "a")).status, 415);
});
test("duplicate form fields are rejected", async () => {
  const store: EnquiryStore = async () => { assert.fail("Storage called"); };
  const r = request("name=Alice&name=Bob", { "Content-Type": "application/x-www-form-urlencoded" });
  assert.equal((await handleEnquiry(r, store, "a")).status, 303);
});
test("store outcomes preserve retries, rate-limit status and error privacy", async () => {
  for (const [outcome, status] of [["saved", 201], ["duplicate", 200], ["conflict", 409], ["limited", 429]] as const) {
    const response = await handleEnquiry(request(valid), async () => outcome, "a");
    assert.equal(response.status, status);
    assert.equal(response.headers.get("Cache-Control"), "no-store");
    if (status === 429) assert.equal(response.headers.get("Retry-After"), "900");
  }
  const result = await handleEnquiry(request(valid), async () => { throw Error("postgres://secret"); }, "a");
  assert.equal(result.status, 503);
  assert.ok(!(await result.text()).includes("secret"));
});
test("strict production CSP contains a nonce and denies unsafe script execution", () => {
  const csp = contentSecurityPolicy("abc123");
  assert.ok(csp.includes("'nonce-abc123'"));
  assert.ok(csp.includes("object-src 'none'"));
  assert.ok(csp.includes("frame-ancestors 'none'"));
  assert.ok(!csp.split(";").find(x => x.trim().startsWith("script-src"))!.includes("unsafe"));
});
