import type { Metadata } from "next";
import { Breadcrumb } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Cookie Notice",
  description: "Learn about cookies and similar technologies on the Home Improvement Services Ltd website.",
  alternates: { canonical: "/cookies" },
};

export default function CookieNoticePage() {
  return (
    <div className="site-width">
      <Breadcrumb items={[{ label: "Cookies" }]} />
      <header className="page-heading">
        <h1>Cookie notice</h1>
        <p>How this website uses cookies and similar technologies.</p>
      </header>
      <div className="page-content copy-stack">
        <h2>Cookies on this website</h2>
        <p>The website application does not set analytics, advertising or visitor login cookies. The quotation form does not store the information you enter in cookies or browser local storage. Submission limits are applied on the server.</p>
        <h2>Links to other websites</h2>
        <p>External services such as WhatsApp may use their own cookies or similar technologies after you follow a link. Their privacy and cookie notices explain how those services operate.</p>
        <p>Read the <a href="/privacy">privacy notice</a> for details about personal information and how to contact us.</p>
      </div>
    </div>
  );
}
