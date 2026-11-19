import { EnquiryError, validateEnquiry, type Enquiry } from "./enquiry-validation";

export type StoreResult = "saved" | "duplicate" | "conflict" | "limited";
export type EnquiryStore = (data: Enquiry, rateKey: string) => Promise<StoreResult>;
const maximumBytes = 8192;

async function readBody(request: Request): Promise<string> {
  if (Number(request.headers.get("content-length")) > maximumBytes) {
    throw new EnquiryError("Please shorten your message.", 413);
  }
  const reader = request.body?.getReader();
  if (!reader) throw new EnquiryError("The form is empty.");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let text = "";
  let length = 0;
  let timeout: ReturnType<typeof setTimeout> | undefined;
  const deadline = new Promise<never>((_, reject) => {
    timeout = setTimeout(() => {
      void reader.cancel().catch(() => {});
      reject(new EnquiryError("The request took too long. Please try again.", 408));
    }, 8000);
  });
  try {
    while (true) {
      const { done, value } = await Promise.race([reader.read(), deadline]);
      if (done) break;
      length += value.byteLength;
      if (length > maximumBytes) {
        await reader.cancel();
        throw new EnquiryError("Please shorten your message.", 413);
      }
      text += decoder.decode(value, { stream: true });
    }
    return text + decoder.decode();
  } catch (error) {
    if (error instanceof EnquiryError) throw error;
    throw new EnquiryError("The form could not be read.");
  } finally {
    clearTimeout(timeout);
    reader.releaseLock();
  }
}

export async function handleEnquiry(request: Request, store: EnquiryStore, clientAddress: string, allowedOrigins: string[] = [new URL(request.url).origin]): Promise<Response> {
  const mime = (request.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
  const wantsJson = mime === "application/json";
  const isForm = mime === "application/x-www-form-urlencoded";
  const responseHeaders = { "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" };
  function fail(error: EnquiryError) {
    console.warn(JSON.stringify({ event: "quotation_rejected", status: error.status, field: error.field }));
    if (isForm) {
      return new Response(null, { status: 303, headers: { ...responseHeaders, Location: "/contact?error=1" } });
    }
    return Response.json({ error: error.message, field: error.field }, {
      status: error.status,
      headers: error.status === 429 ? { ...responseHeaders, "Retry-After": "900" } : responseHeaders,
    });
  }
  try {
    if (request.headers.get("sec-fetch-site") === "cross-site") {
      throw new EnquiryError("Submit the form from this website.", 403);
    }
    const origin = request.headers.get("origin");
    if (origin && !allowedOrigins.includes(origin)) {
      throw new EnquiryError("Submit the form from this website.", 403);
    }
    if (!origin && request.headers.get("sec-fetch-site") !== "same-origin") {
      throw new EnquiryError("Submit the form from this website.", 403);
    }
    if (!wantsJson && !isForm) throw new EnquiryError("Unsupported request format.", 415);
    let input: unknown;
    const text = await readBody(request);
    try {
      if (wantsJson) {
        input = JSON.parse(text);
      } else {
        const params = new URLSearchParams(text);
        if (new Set(params.keys()).size !== [...params].length) {
          throw new Error("Duplicate field");
        }
        input = Object.fromEntries(params);
      }
    } catch {
      throw new EnquiryError("The form could not be read.");
    }
    const data = validateEnquiry(input);
    const bytes = new TextEncoder().encode("quotation:" + clientAddress);
    const digest = await crypto.subtle.digest("SHA-256", bytes);
    const rateKey = Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
    const result = await store(data, rateKey);
    if (result === "limited") throw new EnquiryError("Too many requests. Please wait 15 minutes or email our team.", 429);
    if (result === "conflict") throw new EnquiryError("Reload the form before changing and resending your details.", 409);
    const reference = data.id.slice(0, 8).toUpperCase();
    return wantsJson
      ? Response.json({ reference }, { status: result === "duplicate" ? 200 : 201, headers: responseHeaders })
      : new Response(null, { status: 303, headers: { ...responseHeaders, Location: "/contact?received=" + reference } });
  } catch (error) {
    if (error instanceof EnquiryError) return fail(error);
    console.error(JSON.stringify({ event: "quotation_storage_failed" }));
    return fail(new EnquiryError("We couldn’t save your quotation request. Please try again or email our team.", 503));
  }
}
