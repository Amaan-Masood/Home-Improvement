import { neon } from "@neondatabase/serverless";
import { getSiteOrigin } from "@/lib/site-origin";
import { handleEnquiry } from "@/lib/enquiry-handler";

export const runtime = "nodejs";
export const maxDuration = 15;

export async function POST(request: Request) {
  const address = process.env.VERCEL === "1"
    ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0].trim() || "unknown"
    : "local";
  return handleEnquiry(request, async (data, key) => {
    const databaseUrl = process.env.DATABASE_URL?.trim();
    if (!databaseUrl) throw new Error("Database unavailable");
    const sql = neon(databaseUrl, { fetchOptions: { signal: AbortSignal.timeout(6000) } });
    // Each attempt is counted atomically across all serverless instances.
    await sql.query("DELETE FROM enquiry_rate_limits WHERE window_start < $1", [Date.now() - 86400000]);
    const limit = await sql.query(
      "INSERT INTO enquiry_rate_limits (key, window_start, attempts) VALUES ($1, $2, 1) " +
      "ON CONFLICT (key) DO UPDATE SET " +
      "attempts = CASE WHEN enquiry_rate_limits.window_start <= $2 - 900000 THEN 1 ELSE enquiry_rate_limits.attempts + 1 END, " +
      "window_start = CASE WHEN enquiry_rate_limits.window_start <= $2 - 900000 THEN $2 ELSE enquiry_rate_limits.window_start END " +
      "RETURNING attempts",
      [key, Date.now()],
    );
    if (Number(limit[0].attempts) > 10) return "limited";
    const values = [data.id, data.name, data.phone, data.email, data.postcode, data.service, data.property, data.notes];
    const existing = await sql.query("SELECT name, phone, email, postcode, service, property, notes FROM enquiries WHERE id = $1", [data.id]);
    if (existing.length) {
      const row = existing[0];
      return [row.name, row.phone, row.email, row.postcode, row.service, row.property, row.notes]
        .every((value, index) => value === values[index + 1]) ? "duplicate" : "conflict";
    }
    const saved = await sql.query(
      "INSERT INTO enquiries (id, name, phone, email, postcode, service, property, notes) " +
      "VALUES ($1, $2, $3, $4, $5, $6, $7, $8) ON CONFLICT (id) DO NOTHING RETURNING id",
      values,
    );
    return saved.length ? "saved" : "conflict";
  }, address, [getSiteOrigin(), ...(process.env.VERCEL_URL ? ["https://" + process.env.VERCEL_URL] : [])]);
}
