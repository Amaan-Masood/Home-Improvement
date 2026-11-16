# Grants4 Home Improvements

Next.js website for Grants4 Home Improvements. The project includes the full service catalogue, brand assets, responsive layouts and the assessment enquiry form.

## Deploy to Vercel

1. Extract the ZIP and push the extracted files to a GitHub repository. The directory containing `package.json` is the project root.
2. In Vercel, choose **Add New → Project**, import the repository and select the **Next.js** preset. This project uses Node.js 24.
3. For online enquiries, complete the database setup below before deploying. You can launch with the phone enquiry option by deploying before you connect a database.
4. Deploy. If you connect a custom domain, set `SITE_URL` to its full origin, such as https://www.example.co.uk, and deploy again. Without this setting, the sitemap and canonical URLs use the Vercel production domain.

You can also run `npx vercel --prod` in the extracted project folder.

## Enable online enquiries

1. Connect a Neon Postgres database using the Vercel Marketplace. Make sure `DATABASE_URL` is present in **Settings → Environment Variables** for **Production**. To accept enquiries on preview deployments, link those to a separate preview database.
2. In the Neon SQL Editor for the connected database and branch, run the contents of `database/001_enquiries.sql`.
3. Deploy with the environment variable in place. Submit a test assessment enquiry on /contact. You can review enquiries from the Neon SQL Editor using the query below.

```sql
SELECT created_at, name, phone, email, postcode, service, property, notes
FROM enquiries
ORDER BY created_at DESC;
```

`DATABASE_URL` is a server-side secret. The form writes to the connected database and returns an eight-character enquiry reference. Without `DATABASE_URL`, the contact page displays the business phone number for assessment requests.

## Run locally

Use Node.js 24. Run `npm ci` and `npm run dev`, then open http://localhost:3000. For the online form, copy `.env.example` to `.env.local` and set `DATABASE_URL` for a development database that has the schema above. Run `npm run build` for a production build.

## References

- [Next.js on Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)
- [Neon on Vercel](https://neon.com/docs/guides/vercel)
- [Vercel environment variables](https://vercel.com/docs/environment-variables)
