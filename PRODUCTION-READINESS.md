# Production readiness and session report

## Release status

The website is prepared for Hostinger’s managed Next.js hosting. Quotation enquiries go to one configured staff inbox through Resend. The website has no enquiry database, staff dashboard, visitor accounts or public enquiry lookup. Existing styles, page layout and navigation were retained.

## Hostinger launch

1. Add a Node.js web app in hPanel from a private Git repository or a source ZIP. Select Next.js, Node.js 24 and the folder containing `package.json`. Use `npm ci` when configurable, `npm run build` and the Next.js server (`npm start` where configurable). Exclude `.env.local`, `.git`, `.next` and `node_modules` from uploads. [Hostinger setup](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/).
2. Set the canonical HTTPS domain and redirect HTTP and alternate domains to it. Bypass CDN caching for dynamic HTML and API responses so CSP nonces match. Cache static assets. At the edge, enforce request size and connection time limits and configure a per-client rate limit on `POST /api/enquiries` before enabling the form. Ensure the public cannot bypass the edge. The app has a shared ceiling of 60 valid attempts per 15 minutes **per Node process**, which resets when the process restarts and can be exhausted by a single caller without edge protection.
3. Set the following in hPanel and redeploy. Keep the same indexing and canonical settings at build and runtime. [Hostinger environment settings](https://www.hostinger.com/support/how-to-edit-or-add-environment-variables-after-deployment/).

| Variable | Value |
| --- | --- |
| `SITE_URL` | Final HTTPS origin with no path, e.g. `https://www.example.co.uk`. A bare domain such as `www.example.co.uk` is converted to HTTPS. |
| `SITE_NOINDEX` | Use `1` on previews. Set `0` on the public domain to publish the sitemap and permit indexing. Use hosting access controls for private staging. |
| `ENQUIRIES_ENABLED` | Defaults to off. Set `1` once email and abuse controls are configured. |
| `ENQUIRY_EMAIL_FROM` | Sender address on your verified Resend domain. |
| `ENQUIRY_EMAIL_TO` | Optional inbox override. The default is `contact@homeimprovementservices.uk.com`. |
| `RESEND_API_KEY` | Domain-scoped sending API key, kept server-side in hPanel. |

## Email delivery and operations

Verify your sender domain in Resend, add the required DNS records and disable open and click tracking. Enable MFA for hosting, email delivery and staff mailbox accounts where supported. Limit access to the inbox and remove it when staff leave. [Resend domain setup](https://resend.com/docs/dashboard/domains/introduction).

Submit a clearly labelled synthetic enquiry through the staging form. Verify that the recipient sees the branded HTML email, reference and expected details. The same information is available in plain text, and blocked remote images do not hide the message. The application uses a fixed recipient and an HTTPS email API. The provider must acknowledge acceptance before the form returns success. Acceptance means queued for delivery. Monitor bounces, suppression and provider delivery events to detect messages that do not reach the inbox.

Retries of the same submission use the same idempotency key. The provider deduplicates within its 24-hour window. If the provider rejects or times out, the form asks the visitor to retry or email the team directly. The application has no persistent queue or stored copy to recover from. Monitor failure events and `429` responses. If the email integration fails in production, disable `ENQUIRIES_ENABLED` and redeploy to direct visitors to the existing contact email. [Resend idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys).

## UK privacy and launch checks

- The privacy notice explains that quotation information is sent to the authorised team by email. The app sets no analytics, advertising or visitor login cookies. Verify whether hosting, security services or widgets add browser storage before launch. Review PECR requirements before adding tracking. [ICO storage and access guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/guidance-on-the-use-of-storage-and-access-technologies/).
- Confirm lawful bases, processors, contracts and actual data flows for hosting, email providers, WhatsApp and installation partners. Check international transfers and update the notice where required. Adopt a mailbox retention schedule for enquiries and apply it to exports and backups. Assign owners for rights requests, complaints and breaches. [ICO right to be informed](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/individual-rights/right-to-be-informed/).
- Companies House lists SIC **73110, Advertising agencies** for the company. Confirm it reflects the actual business and substantiate installer, funding and experience claims before launch. [Companies House record](https://find-and-update.company-information.service.gov.uk/company/16590589).

## OWASP Top 10:2025 review

| Category | Controls and operations |
| --- | --- |
| A01 Broken access control | Public POST-only form, no record retrieval, fixed server-configured email recipient. Restrict access to staff accounts. |
| A02 Security misconfiguration | Nonce-based CSP, HSTS, framing and MIME protections, private response caching policy and no browser production source maps. Verify proxy and TLS settings. |
| A03 Software supply chain failures | Lockfile and package audit. Monitor advisories and install dependency updates. |
| A04 Cryptographic failures | HTTPS site and email API, server-only sending key. Check email transport and provider storage controls. |
| A05 Injection | Strict field validation, bounded request body, fixed recipients and subject format, escaped HTML email and structured data. |
| A06 Insecure design | Origin checks, bounded body reads, content-type checks, process limits and required edge controls against abuse. |
| A07 Authentication failures | No visitor authentication. Restrict staff through hosting and mail accounts with MFA. |
| A08 Software or data integrity failures | Provider acknowledgement and idempotent retries within its deduplication window. Limit who can deploy or change the recipient. |
| A09 Security logging and alerting failures | Status-only application events, with no form contents or API secrets. Configure provider delivery and failure alerts. |
| A10 Mishandling exceptional conditions | Short network timeout and generic `503` when provider acceptance cannot be confirmed. The form remains disabled without valid settings. |

[OWASP Top 10:2025](https://top10.owasp.org/2025/0x00_2025-Introduction/).

## SEO, AIO, GEO and AEO

Page titles, descriptions, canonical URLs, service social previews and non-visible business, service and FAQ structured data remain in place. The sitemap includes services and policies. API and non-public environments send `noindex`. Validate final-domain metadata, robots and sitemap responses, then submit the sitemap in Search Console. [Google generative search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

## Page performance

The homepage serves pre-encoded AVIF hero images in four responsive sizes, with WebP fallbacks. The shared header and footer use smaller lossless WebP wordmarks, with a 2× variant. The main image retains high fetch priority. Existing lazy loading and local WOFF2 fonts remain in use.

Local Chromium on the production build selected a 29,260-byte hero and 11,268-byte wordmark at 390px and 1×, down from the previous 92,192-byte and 95,622-byte assets for that viewport. At 1440px and 2×, the selected hero and wordmark totalled 269,236 bytes, compared with 513,280 bytes previously. These figures compare the two image payloads, not entire page load time.

Public media and fonts cache for one day. Dynamic pages and enquiries keep their existing no-store protection. Local Chromium verified both asset selection and cache headers. Measure Core Web Vitals on the deployed Hostinger site to account for the CDN and visitor networks.

## Verify and roll back

The email-only update passed the Node.js 24 production build, all 11 security tests, production HTTP checks and the npm dependency audit, which reported zero vulnerabilities. Email acceptance and failures were tested with a mocked provider. Live delivery and the Hostinger edge configuration still need staging checks.

On Node.js 24 run `npm ci`, `npm run test:security`, `npm audit --audit-level=high`, and with `SITE_URL` set run `npm run build` followed by `node tests/http-security.mjs`. On staging, check HTTPS redirects, CSP and form hydration, allowed origin, cache behaviour, metadata, cookies, edge rate limits and email acceptance, failure and delivery. For an email incident, disable the form to show the existing email fallback. For a site incident, redeploy the last compatible release.
