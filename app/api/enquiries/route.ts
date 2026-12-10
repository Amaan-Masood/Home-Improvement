import { getSiteOrigin } from "@/lib/site-origin";
import { handleEnquiry } from "@/lib/enquiry-handler";
import { getEnquiryEmailConfig, sendEnquiryEmail } from "@/lib/enquiry-email";

export const runtime = "nodejs";
export const maxDuration = 15;

let windowEnd = 0;
let attempts = 0;

export async function POST(request: Request) {
  const siteOrigin = getSiteOrigin();
  const config = getEnquiryEmailConfig(siteOrigin);
  return handleEnquiry(request, async (data) => {
    if (!config) throw new Error("Enquiries unavailable");
    const now = Date.now();
    if (now >= windowEnd) {
      windowEnd = now + 900000;
      attempts = 0;
    }
    if (attempts >= 60) return "limited";
    attempts += 1;
    await sendEnquiryEmail(data, config);
    return "accepted";
  }, [siteOrigin]);
}
