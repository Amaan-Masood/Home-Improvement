# Application security review

Reviewed 19 November 2026. Scope covers this repository, its quotation form, API,
dependencies, security headers and local production HTTP behavior.

## Findings and changes

| Area | Result |
| --- | --- |
| Dependency advisories | Upgraded Next.js 16.3.4 to 16.4.6. npm audit --omit=dev reports zero known vulnerabilities in the Vercel project at review time. |
| Input validation | Server checks field names and string types, Unicode normalization, maximum lengths, control characters, fixed-choice membership, phone, email, postcode, UUID and numeric bill format. Property type and applicant tenure are separate. |
| Request parsing | JSON and URL-encoded forms only. Duplicate form keys rejected. Request body limited to 8 KiB while streaming, including requests without Content-Length, with an eight-second read deadline. |
| Cross-site submissions | Browser Origin must match configured production/deployment origins. Cross-site Fetch Metadata rejected. Requests without Origin require same-origin Fetch Metadata. This public form has no authenticated session. |
| SQL injection | SQL structure is constant and all customer data is passed as bound query parameters. Free text remains text, preserving legitimate apostrophes and punctuation. |
| Script injection | React escapes rendered values. A fresh nonce-based production CSP permits framework scripts and blocks arbitrary scripts, objects and framing. Inline styles remain permitted for framework compatibility. |
| Rate limiting | A shared database row atomically counts up to ten valid requests per network identifier per 15 minutes. Raw IP addresses are not stored. Old rate-limit rows are deleted during subsequent submissions after 24 hours. |
| Retries | Existing request IDs never overwrite an enquiry. Identical completed retries return the original reference. Changed payloads using an existing ID are rejected. Concurrent insert conflicts can be retried. |
| Error handling | Client responses exclude connection strings, stack traces and SQL errors. Logs record event/status/field metadata rather than customer details or payloads. Failed writes return an explicit failure. |
| Browser protections | CSP, frame denial, MIME sniffing protection, restricted browser permissions, referrer policy and HTTPS transport header. Nonce-bearing responses use private/no-store caching. |
| Exposed data | The API accepts POST only. It exposes no listing, download or retrieval of customer submissions. Returned references are acknowledgements, not authentication credentials. |
| Secrets and outbound requests | Database URL stays server-side. No customer input controls SQL identifiers, remote fetch destinations, shell commands or file paths. The committed .env.example contains placeholders only. |

## OWASP Top 10 coverage

| 2025 category | Repository review |
| --- | --- |
| A01 Broken Access Control | Public submission endpoint reviewed, same-origin protections added, no customer-data read API. Database-console access remains controlled by the hosting/database account. |
| A02 Security Misconfiguration | Security headers and private caching added. Development server is excluded from production deployment. |
| A03 Software Supply Chain Failures | Locked dependencies audited and Next.js patched. Registry checks reflect known advisories at review time. |
| A04 Cryptographic Failures | HTTPS required in production hosting. Secrets remain server-side. Provider database encryption and backups need account-side verification. |
| A05 Injection | Bound SQL queries, exact field validation, React output escaping and nonce CSP. |
| A06 Insecure Design | Request bounds, read timeout, durable throttling, duplicate protection and fail-safe writes. |
| A07 Authentication Failures | No customer login/session flow in this application. Hosting, GitHub and database account authentication are outside this code review. |
| A08 Software or Data Integrity Failures | Dependency lockfile retained. Incoming objects are validated before storing and cannot choose SQL structure. CI signing and branch policies need account-side verification. |
| A09 Security Logging and Alerting Failures | Structured rejection/failure logs added without raw form bodies. Log retention and alert delivery require hosting configuration. |
| A10 Mishandling of Exceptional Conditions | Bounded parsing and controlled 400/403/408/409/413/415/429/503 responses, client retry behavior and database failure handling tested. |

## Verification

- npm run test:security passed all ten test groups, covering valid forms and rejected outdated requests,
  property and tenure choices, malicious fixed choices, type confusion, control
  characters, SQL/HTML text handling, origin checks, oversized UTF-8 input,
  malformed requests, duplicate keys, retries, throttling and error privacy.
- npm run build completed with TypeScript checks.
- node tests/http-security.mjs verified actual production response headers, unique
  script nonces, rendered quotation fields/company email and API failures.
- npm audit --omit=dev reported zero known vulnerabilities for this source tree.

## Deployment requirements and remaining verification

Apply database/002_enquiry_rate_limits.sql to the existing Neon database before
deploying this update. New installations need both SQL files in numeric order.
DATABASE_URL must refer to that database. SITE_URL must be the exact HTTPS origin
when using a custom domain. The endpoint returns a safe 503 if storage or its
rate-limit table is unavailable.

On Vercel, the network identity uses the platform's x-vercel-forwarded-for header.
Local execution uses a shared local identity. The separately hosted Sites version
uses Cloudflare's connecting-IP header and its own D1 migration.

Rate limiting happens after inexpensive bounded input validation and counts valid
submission attempts. It is not a perimeter DDoS defense. Provider firewall,
deployment permissions, production database migrations, least-privilege database
roles, encryption, backups, retention, log alerts and mailbox security were not
accessible for independent verification. No production customer data was used
during testing. A source review and regression checks cannot guarantee immunity
from all attacks or certify a deployment.

Company email is a displayed mailto link. Automatic quotation notification emails
are not configured by this update.

## References

- https://top10.owasp.org/2025/
- https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html
- https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html
- https://nextjs.org/docs/app/guides/content-security-policy
- https://vercel.com/docs/headers/request-headers
