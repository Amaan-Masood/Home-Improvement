import { spawn } from "node:child_process";
import assert from "node:assert/strict";

const origin = "http://127.0.0.1:3101";
const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", "3101"], {
  env: { ...process.env, SITE_URL: origin, ENQUIRIES_ENABLED: "0" },
  stdio: ["ignore", "pipe", "pipe"],
});
let output = "";
server.stderr.on("data", data => { output += data; });
try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Server startup timed out")), 20000);
    server.stdout.on("data", data => {
      output += data;
      if (output.includes("Ready in")) { clearTimeout(timer); resolve(); }
    });
    server.on("exit", code => { clearTimeout(timer); reject(new Error("Test server exited " + code)); });
  });
  const response = await fetch(origin + "/contact");
  const html = await response.text();
  assert.equal(response.status, 200);
  const policy = response.headers.get("content-security-policy");
  const nonce = policy.match(/'nonce-([^']+)'/)[1];
  const scripts = [...html.matchAll(/<script\b([^>]*)>/g)];
  assert(scripts.length > 0);
  assert(scripts.every(script => script[1].includes('nonce="' + nonce + '"')));
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert(!response.headers.has("x-powered-by"));
  for (const text of ["Book your free quotation", "Choose an option", "Choose property type", "Choose tenure type", "contact@homeimprovementservices.uk.com"]) {
    assert(html.includes(text), text);
  }
  assert.match(html, /<fieldset[^>]+disabled/);
  const selectedService = await fetch(origin + "/contact?service=solar-panels");
  assert.match(await selectedService.text(), /Solar panels \+ inverter/);
  const second = await fetch(origin + "/contact");
  assert.notEqual(second.headers.get("content-security-policy"), policy);
  assert.equal(second.headers.get("x-robots-tag"), "noindex");
  assert(!second.headers.has("set-cookie"));
  const home = await fetch(origin);
  const homeNonce = home.headers.get("content-security-policy").match(/'nonce-([^']+)'/)[1];
  const homeHtml = await home.text();
  assert.match(homeHtml, /"@type":"HomeAndConstructionBusiness"/);
  assert.match(homeHtml, new RegExp('type="application/ld\\+json" nonce="' + homeNonce + '"'));
  assert.equal((await fetch(origin + "/cookies")).status, 200);
  assert.equal((await fetch(origin + "/api/enquiries")).status, 405);
  const post = (body, suppliedOrigin = origin) => fetch(origin + "/api/enquiries", {
    method: "POST", headers: { origin: suppliedOrigin, "content-type": "application/json" }, body: JSON.stringify(body),
  });
  assert.equal((await post({ name: { $ne: "" } })).status, 400);
  assert.equal((await post({}, "https://evil.example")).status, 403);
  const unavailable = await post({ name: "QA", phone: "07700900123", postcode: "B23 6EP", service: "solar-panels", property: "house", tenure: "owner" });
  assert.equal(unavailable.status, 503);
  assert(!(await unavailable.text()).includes("RESEND_API_KEY"));
  console.log("Production HTTP security checks passed.");
} finally {
  server.kill();
}
