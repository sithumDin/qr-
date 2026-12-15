import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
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
      {(GTM_ID || GA_ID) && (
        <head>
          {/* Written into the server HTML so Google's tag checker can find it. Skipped on private pages (QR landing pages, dashboard, email verification). */}
          {GTM_ID ? (
            <script dangerouslySetInnerHTML={{ __html: `if(!/^\\/(p\\/|dashboard|verify-email)/.test(location.pathname)){window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtm.js?id=${GTM_ID}';document.head.appendChild(s);}` }} />
          ) : (
            <script dangerouslySetInnerHTML={{ __html: `if(!/^\\/(p\\/|dashboard|verify-email)/.test(location.pathname)){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=${GA_ID}';document.head.appendChild(s);window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');}` }} />
          )}
        </head>
      )}
      <body className="min-h-screen antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:p-3">Skip to content</a>
        <JsonLd data={[organizationLd(), websiteLd(), NAV_LD]} />
        <Header />
        <div id="main">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
