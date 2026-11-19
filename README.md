# Home Improvement Services Ltd

Next.js website for Home Improvement Services Ltd. The project includes the full service catalogue, brand assets, responsive layouts and the assessment enquiry form.

## Deploy to Vercel

1. Extract the ZIP and push the extracted files to a GitHub repository. The directory containing `package.json` is the project root.
2. In Vercel, choose **Add New → Project**, import the repository and select the **Next.js** preset. This project uses Node.js 24.
3. Complete the database setup below before launching online bookings.
4. Deploy. If you connect a custom domain, set `SITE_URL` to its full origin, such as https://www.example.co.uk, and deploy again. Without this setting, the sitemap and canonical URLs use the Vercel production domain.

You can also run `npx vercel --prod` in the extracted project folder.

## Enable online enquiries

1. Connect a Neon Postgres database using the Vercel Marketplace. Make sure `DATABASE_URL` is present in **Settings → Environment Variables** for **Production**. To accept enquiries on preview deployments, link those to a separate preview database.
2. In the Neon SQL Editor for the connected database and branch, run `database/001_enquiries.sql` and then `database/002_enquiry_rate_limits.sql`.
3. Deploy with the environment variable in place. Submit a test assessment enquiry on /contact. You can review enquiries from the Neon SQL Editor using the query below.

```sql
SELECT created_at, name, phone, email, postcode, service, property, notes
FROM enquiries
ORDER BY created_at DESC;
```

`DATABASE_URL` is a server-side secret. The form writes to the connected database and returns an eight-character booking reference. A customer’s optional monthly electricity bill is saved with their enquiry notes. The form enables submissions when `DATABASE_URL` is configured.

## Run locally

Use Node.js 24. Run `npm ci` and `npm run dev`, then open http://localhost:3000. For the online form, copy `.env.example` to `.env.local` and set `DATABASE_URL` for a development database that has the schema above. Run `npm run build` for a production build.

## References

- [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)
- [Neon on Vercel](https://neon.com/docs/guides/vercel)
- [Vercel environment variables](https://vercel.com/docs/environment-variables)


## Quotation form update

The form offers ASHP and Solar panels + inverter, property type (House, Bungalow,
Flat/Maisonette), and Private Owner or Private Tenant. Applicant tenure and the
optional electricity bill are saved in enquiry notes. Existing enquiry rows remain
readable without changing their property values.

For an existing Neon database, apply database/002_enquiry_rate_limits.sql before
deploying this update. The quotation endpoint fails safely if this table is missing.
Set SITE_URL to the exact HTTPS origin of a custom domain. The configured production
and deployment origins are accepted for form submissions.

The company email is displayed as a mailto link. Requests are saved to the database.
Automatic email notifications require a separately configured email service.

Run npm run test:security, npm run build and npm audit --omit=dev for the security
checks. SECURITY-REVIEW.md records the scope, findings and deployment requirements.
