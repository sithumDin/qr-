import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { BUSINESS, WHATSAPP_URL } from "@/lib/business";
import { GA_ID, GTM_ID, SITE_NAME } from "@/lib/env";
import { breadcrumbLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Privacy Policy", description: `What ${SITE_NAME} collects, which cookies it uses and how to ask for your data to be deleted.`, path: "/privacy" });

export default function Page() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "Privacy", path: "/privacy" }];
  const h2 = "mt-10 text-xl font-bold";
  const list = "mt-3 grid list-disc gap-2 pl-5 text-muted";
  return (
    <main className="mx-auto max-w-3xl px-4 pb-8 pt-8">
      <JsonLd data={[breadcrumbLd(crumbs)]} />
      <Breadcrumbs items={crumbs} />
      <h1 className="mt-8 text-4xl font-extrabold tracking-tight">Privacy policy</h1>
      <p className="mt-4 text-muted">{SITE_NAME} is run by {BUSINESS.name}, {BUSINESS.address}. This page explains what we collect and why.</p>

      <h2 className={h2}>What we collect</h2>
      <ul className={list}>
        <li><strong className="text-fg">Free static QR codes</strong> are made in your browser. You don&apos;t need an account.</li>
        <li><strong className="text-fg">Accounts:</strong> your name, email address and a hashed password. If you use Google sign-in, we receive your name, email address and Google account ID. We also store whether you asked for product updates.</li>
        <li><strong className="text-fg">Dynamic QR codes:</strong> the content and design you save.</li>
        <li><strong className="text-fg">Scans of dynamic QR codes:</strong> time, device type, operating system, the referring website and, where available, country and city. The code&apos;s owner sees these as statistics. We don&apos;t save IP addresses with them.</li>
        <li><strong className="text-fg">Stand inquiries:</strong> your name, email, phone number, delivery address and the order details you enter. We use them to reply and deliver your order.</li>
      </ul>

      <h2 className={h2}>Cookies</h2>
      <ul className={list}>
        <li>A sign-in cookie keeps you logged in for 14 days.</li>
        <li>A short-lived cookie protects Google sign-in and expires after 10 minutes.</li>
        {(GA_ID || GTM_ID) && <li>Google Analytics cookies measure visits, as described below.</li>}
      </ul>

      {(GA_ID || GTM_ID) && (
        <>
          <h2 className={h2}>Google Analytics</h2>
          <p className="mt-3 text-muted">We use Google Analytics to see which pages people visit and how they find us. Google receives information such as the page address, your device and browser, and your approximate location. It is not loaded on the pages opened by scanning a QR code, in your dashboard or on the email verification page. You can block it with your browser settings or <a className="underline underline-offset-4" href="https://tools.google.com/dlpage/gaoptout">Google&apos;s opt-out add-on</a>. See <a className="underline underline-offset-4" href="https://policies.google.com/technologies/partner-sites">how Google uses this data</a>.</p>
        </>
      )}

      <h2 className={h2}>Who else handles your data</h2>
      <p className="mt-3 text-muted">We don&apos;t sell your data. It is handled by the providers that host the site and deliver our email{GA_ID || GTM_ID ? ", by Google Analytics" : ""} and by Google if you choose Google sign-in.</p>

      <h2 className={h2}>Your choices</h2>
      <p className="mt-3 text-muted">To see, correct or delete your data, <a className="underline underline-offset-4" href={WHATSAPP_URL.split("?")[0]}>message us on WhatsApp</a> or call {BUSINESS.phones.map((p) => p.label).join(" / ")}.</p>
    </main>
  );
}
