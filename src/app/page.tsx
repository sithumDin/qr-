import Link from "next/link";
import { QrStudio } from "@/components/QrStudio";
import { JsonLd } from "@/components/JsonLd";
import { Faq } from "@/components/Faq";
import { AnalyticsPreview, StaticVsDynamic, UseCaseStrip } from "@/components/Visuals";
import { HowItWorks } from "@/components/Manual";
import { ServiceTeaser } from "@/components/Ceylon";
import { pageMetadata, faqLd, softwareLd } from "@/lib/seo";
import { SITE_NAME } from "@/lib/env";
import { tools } from "@/content/tools";
import { useCases } from "@/content/usecases";

export const metadata = pageMetadata({
  title: `Free QR Code Generator – No Expiry, No Signup, No Subscription | ${SITE_NAME}`,
  description: "100% free QR code generator: static and dynamic QR codes that never expire. No subscription, no watermark, no scan limits. QR menus, vCard, WhatsApp, WiFi.",
  path: "/",
});

const faqs = [
  { q: "Is this QR code generator really free?", a: "Yes, 100% free. No subscription, no trial, no watermark and no scan limits. Static codes need no signup." },
  { q: "Do the QR codes expire?", a: "No. Static QR codes store the content in the image so they work forever, and our dynamic QR codes have no trial or paid plan that can run out." },
  { q: "What is a dynamic QR code?", a: "A dynamic QR code points to a short link you control. Change the destination or content later without reprinting, and see scan statistics." },
  { q: "Do I need an account?", a: "Not for static codes. Create a free account, verified by email or Google, to make editable dynamic codes with scan analytics." },
  { q: "Can I make a QR menu for my restaurant?", a: "Yes. Build a digital menu with sections, items and LKR prices, and update it any time while the printed QR code stays the same." },
  { q: "Which file formats can I download?", a: "PNG for screens and SVG for print, with your chosen colours." },
];

const features = [
  ["Never expires", "Static codes live inside the image. No server, no trial, no deadline."],
  ["Edit after printing", "Dynamic codes redirect through a short link. Change the destination any time, free."],
  ["Scan analytics", "Total scans, last 30 days, countries, devices and operating systems."],
  ["Menus, vCards, links", "Mobile-first pages hosted for you: QR menu, contact card, link-in-bio."],
];

export default function Home() {
  return (
    <main>
      <JsonLd data={[faqLd(faqs), softwareLd()]} />
      <section className="relative overflow-hidden">
        <div className="hero-bg absolute inset-0 -z-10" aria-hidden />
        <div className="mx-auto max-w-5xl px-4 pb-8 pt-12 text-center sm:pt-16">
          <p className="badge badge-accent mx-auto w-fit">100% free · No subscription · No expiry</p>
          <h1 className="mx-auto mt-5 max-w-3xl text-4xl font-extrabold leading-[1.05] sm:text-6xl">Free QR Code Generator</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted">Create custom QR codes for links, WiFi, WhatsApp, vCards and more. Add your colours and logo, then download in PNG or SVG. No signup, no watermark.</p>
        </div>
        <div id="generator" className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-4 text-left"><QrStudio mode="url" /></div>
        <ul className="mx-auto mt-6 flex max-w-3xl flex-wrap justify-center gap-x-6 gap-y-2 px-4 text-sm text-muted" aria-label="Highlights">
          {["No signup for static codes", "No watermark", "QR codes never expire", "PNG & SVG download"].map((t) => <li key={t} className="check">{t}</li>)}
        </ul>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4" aria-labelledby="types">
        <p className="eyebrow">QR code types</p>
        <h2 id="types" className="mt-2 text-3xl font-bold sm:text-4xl">A QR code for everything you share</h2>
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {tools.map((t) => (
            <li key={t.slug}><Link href={`/qr-code-generator/${t.slug}`} className="card card-hover flex h-full items-center justify-between gap-2 !p-4"><span className="font-semibold">{t.name}</span><span aria-hidden className="text-muted">→</span></Link></li>
          ))}
        </ul>
      </section>

      <UseCaseStrip />
      <HowItWorks />
      <StaticVsDynamic />
      <AnalyticsPreview />

      <section className="mx-auto mt-24 max-w-5xl px-4" aria-labelledby="why">
        <p className="eyebrow">Why {SITE_NAME}</p>
        <h2 id="why" className="mt-2 max-w-xl text-3xl font-bold sm:text-4xl">Everything you need, nothing you don&apos;t</h2>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(([t, d]) => (
            <li key={t} className="card card-hover"><h3 className="font-semibold">{t}</h3><p className="mt-2 text-sm leading-relaxed text-muted">{d}</p></li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-24 max-w-5xl px-4">
        <h2 className="text-2xl font-bold sm:text-3xl">QR codes for your industry</h2>
        <ul className="mt-5 flex flex-wrap gap-2">
          {useCases.map((t) => <li key={t.slug}><Link href={`/use-cases/${t.slug}`} className="btn">{t.name}</Link></li>)}
          <li><Link href="/sri-lanka" className="btn">QR code generator Sri Lanka</Link></li>
        </ul>
      </section>

      <ServiceTeaser />

      <div className="mx-auto mt-24 max-w-3xl px-4"><Faq faqs={faqs} /></div>
    </main>
  );
}
