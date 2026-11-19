import { getSiteOrigin } from "@/lib/site-origin";
import { connection } from "next/server";
import type { Metadata } from "next";
import { Footer, Header } from "@/components/site-shell";
import { company } from "@/lib/site-content";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: { default: company.brand + " | Birmingham & West Midlands", template: "%s | " + company.brand },
  description: "Book a free quotation for solar installation, heating, insulation or EV charging in Birmingham and the West Midlands.",
  icons: { icon: "/brand-icon.png" },
  openGraph: {
    siteName: company.brand,
    locale: "en_GB",
    type: "website",
    images: [{ url: "/media/hero-960.webp", width: 960, height: 720, alt: "A brick home with rooftop solar panels" }],
  },
  twitter: { card: "summary_large_image" },
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  await connection();
  return (
    <html lang="en-GB">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <a
          className="whatsapp-link"
          href={company.whatsappHref + "?text=" + encodeURIComponent("Hi, I’d like to book a free home energy quotation.")}
          aria-label="Chat with us on WhatsApp"
        >
          <span className="whatsapp-message" aria-hidden="true">How can we help?</span>
          <span className="whatsapp-button" aria-hidden="true">
          <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-8.66 15l-1.4 5.06 5.19-1.36A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.08-1.12l-.36-.21-2.77.72.74-2.7-.23-.37A8 8 0 1 1 12 20Zm4.38-5.97c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.19-.71-.63-1.19-1.42-1.33-1.66-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.19-.47-.39-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.57 4.08 3.6.57.25 1.01.39 1.36.5.57.18 1.09.16 1.5.1.46-.07 1.42-.58 1.62-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
          </svg>
          </span>
        </a>
      </body>
    </html>
  );
}
