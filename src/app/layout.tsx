import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { GA_ID, GTM_ID, SITE_NAME, SITE_URL } from "@/lib/env";
import { organizationLd, siteNavLd, websiteLd } from "@/lib/seo";

const NAV_LD = siteNavLd([
  { name: "Free QR Code Generator", path: "/qr-code-generator" },
  { name: "QR Code Types", path: "/qr-code-generator" },
  { name: "QR Code Menu Generator", path: "/qr-code-generator/menu" },
  { name: "WiFi QR Code Generator", path: "/qr-code-generator/wifi" },
  { name: "QR Code Use Cases", path: "/use-cases" },
  { name: "QR Code Guides", path: "/guides" },
  { name: "3D Printed QR Stands", path: "/3d-printed-qr-code-stand" },
]);

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }, { media: "(prefers-color-scheme: dark)", color: "#0b1020" }] };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} – 100% Free QR Code Generator, No Expiry, No Subscription`, template: `%s | ${SITE_NAME}` },
  description: "100% free QR code generator: static and dynamic QR codes that never expire. No subscription, no watermark, no scan limits. QR menus, vCards and scan analytics.",
  applicationName: SITE_NAME,
  manifest: "/manifest.webmanifest",
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : undefined,
  openGraph: { siteName: SITE_NAME, type: "website", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3">Skip to content</a>
        <JsonLd data={[organizationLd(), websiteLd(), NAV_LD]} />
        <Header />
        <div id="main">{children}</div>
        <Footer />
        {(GTM_ID || GA_ID) && <Analytics id={GA_ID} gtm={GTM_ID} />}
      </body>
    </html>
  );
}
