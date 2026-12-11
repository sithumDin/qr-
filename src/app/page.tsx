import Link from "next/link";
import { StaticGenerator } from "@/components/StaticGenerator";
import { JsonLd } from "@/components/JsonLd";
import { pageMetadata, faqLd, softwareLd } from "@/lib/seo";
import { SITE_NAME } from "@/lib/env";
import { tools } from "@/content/tools";
import { useCases } from "@/content/usecases";

export const metadata = pageMetadata({
  title: `Free QR Code Generator – Dynamic & Static QR Codes | ${SITE_NAME}`,
  description: "Free QR code generator: create static QR codes instantly with no signup, or dynamic QR codes you can edit and track. QR menus, vCards, WhatsApp, WiFi. Made for Sri Lanka.",
  path: "/",
});

const faqs = [
  { q: "Is this QR code generator really free?", a: "Yes. Static and dynamic QR codes, scan analytics and downloads are all 100% free with no paid plans." },
  { q: "What is a dynamic QR code?", a: "A dynamic QR code points to a short link that you control. You can change the destination or content later without reprinting, and see scan statistics." },
  { q: "Do I need to sign up?", a: "Not for static codes. The generator above works instantly in your browser. Sign up to create editable, trackable dynamic codes." },
  { q: "Can I make a QR menu for my restaurant?", a: "Yes. Create a digital menu with sections, items and LKR prices, and update it any time while the printed QR code stays the same." },
  { q: "Which file formats can I download?", a: "PNG for screens and SVG for print, with your chosen colours." },
];

const features = [
  ["Dynamic QR codes", "Change the destination any time. Pause or resume. No reprinting."],
  ["Scan analytics", "Total scans, last 30 days, top countries, devices and operating systems."],
  ["QR menus & vCards", "Mobile-first menu, contact card and link-in-bio pages, hosted for free."],
  ["Print-ready", "High-resolution PNG and vector SVG with custom colours."],
];

export default function Home() {
  return (
    <main>
      <JsonLd data={[faqLd(faqs), softwareLd()]} />
      <section className="mx-auto max-w-5xl px-4 pt-10 pb-6 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Free QR Code Generator</h1>
        <p className="mx-auto mt-3 max-w-2xl text-lg text-muted">Create a QR code in seconds, no signup. Need to edit it later and track scans? Make a free dynamic QR code.</p>
      </section>
      <div className="mx-auto max-w-4xl px-4 text-left"><StaticGenerator mode="url" /></div>

      <section className="mx-auto mt-14 max-w-5xl px-4">
        <h2 className="text-2xl font-bold">Everything you need, free</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(([t, d]) => (
            <li key={t} className="card"><h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p></li>
          ))}
        </ul>
        <p className="mt-6"><Link href="/signup" className="btn btn-primary">Create a free dynamic QR</Link></p>
      </section>

      <section className="mx-auto mt-14 max-w-5xl px-4">
        <h2 className="text-2xl font-bold">QR code generators for every need</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {tools.map((t) => <li key={t.slug}><Link href={`/qr-code-generator/${t.slug}`} className="btn">{t.name}</Link></li>)}
        </ul>
        <h2 className="mt-10 text-2xl font-bold">QR codes for your industry</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {useCases.map((t) => <li key={t.slug}><Link href={`/use-cases/${t.slug}`} className="btn">{t.name}</Link></li>)}
          <li><Link href="/sri-lanka" className="btn">QR code generator Sri Lanka</Link></li>
        </ul>
      </section>

      <section className="mx-auto mt-14 max-w-3xl px-4">
        <h2 className="text-2xl font-bold">Frequently asked questions</h2>
        <div className="mt-3 grid gap-3">
          {faqs.map((f) => (
            <details key={f.q} className="card"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-2 text-muted">{f.a}</p></details>
          ))}
        </div>
      </section>
    </main>
  );
}
