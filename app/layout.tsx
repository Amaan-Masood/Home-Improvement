import type { Metadata } from "next";
import { Footer, Header } from "@/components/site-shell";
import { company } from "@/lib/grants4";
import { getSiteOrigin } from "@/lib/site-origin";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: { default: "Grants4 Home Improvements | Birmingham & West Midlands", template: "%s | Grants4 Home Improvements" },
  description: "Explore solar panels, battery storage, heating, insulation and EV charging. Request a free home energy assessment with Grants4 in Birmingham and the West Midlands.",
  icons: { icon: "/favicon.png" },
  openGraph: {
    siteName: company.brand,
    locale: "en_GB",
    type: "website",
    images: [{ url: "/media/hero-960.webp", width: 960, height: 720, alt: "A brick home with rooftop solar panels" }],
  },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
