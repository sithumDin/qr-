import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { ContactCard, OrderButtons, OrderSteps, StandCloseup, StandGallery, StandPhoto, WhatWePrint } from "@/components/Ceylon";
import { OrderInquiry } from "@/components/OrderInquiry";
import { breadcrumbLd, faqLd, pageMetadata } from "@/lib/seo";
import { BUSINESS, STAND_PATH } from "@/lib/business";
import { SITE_URL } from "@/lib/env";

export const metadata = pageMetadata({
  title: `3D Printed QR Code Table Stand Sri Lanka – LKR ${BUSINESS.standPriceLkr} | ${BUSINESS.name}`,
  description: `Custom 3D printed QR code table stands for menus, Google reviews, WhatsApp and payment links. Only LKR ${BUSINESS.standPriceLkr} per stand, courier islandwide in Sri Lanka. Bulk orders welcome.`,
  path: STAND_PATH,
  image: "/images/ceylon3d-qr-stand-restaurant.jpg",
});

const faqs = [
  { q: "How much is a QR code table stand?", a: `Our 3D printed QR code stands are LKR ${BUSINESS.standPriceLkr} each. Bulk orders are welcome, message us for a quote.` },
  { q: "What can I link to?", a: "Anything with a web address: your menu, website, Facebook, Instagram, Google reviews, WhatsApp or a payment link." },
  { q: "How do I order?", a: "Send your link by WhatsApp or Facebook. We create the QR code, 3D print your stand and courier it to your door." },
  { q: "How much is shipping to other countries?", a: "Choose your country in the quote form above to see the courier charge. We estimate it from Sri Lanka Post foreign air mail packet rates by country zone and parcel weight, and confirm the final price before you pay." },
  { q: "Do you deliver outside Colombo?", a: "Yes, we deliver anywhere in Sri Lanka by courier." },
  { q: "Will it scan on every phone?", a: "Yes. The raised QR code is designed with strong black and white contrast so it scans quickly on any modern phone camera." },
  { q: "Can I make a free QR code without ordering a stand?", a: "Yes. Our online QR code generator is free. The 3D printed stand is an optional extra for businesses that want a physical display." },
];

const product = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "3D Printed QR Code Table Stand",
  description: "Black and white 3D printed “SCAN ME” stand with a raised QR code for menus, reviews and payment links.",
  image: `${SITE_URL}/images/ceylon3d-qr-stand-restaurant.jpg`,
  brand: { "@type": "Brand", name: BUSINESS.name },
  offers: { "@type": "Offer", price: String(BUSINESS.standPriceLkr), priceCurrency: "LKR", availability: "https://schema.org/InStock", url: `${SITE_URL}${STAND_PATH}` },
};
const business = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BUSINESS.name,
  telephone: BUSINESS.phones.map((p) => p.tel),
  address: { "@type": "PostalAddress", streetAddress: "No 23, Gonavila", addressLocality: "Makandura", addressCountry: "LK" },
  areaServed: "LK",
  url: `${SITE_URL}${STAND_PATH}`,
};

export default function Page() {
  const crumbs = [{ name: "Home", path: "/" }, { name: "3D printed QR stands", path: STAND_PATH }];
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <JsonLd data={[breadcrumbLd(crumbs), faqLd(faqs), product, business]} />
      <Breadcrumbs items={crumbs} />
      <header className="mt-8 grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <span className="badge badge-accent">{BUSINESS.name} · Made in Sri Lanka</span>
          <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] sm:text-6xl">3D printed QR code table stands</h1>
          <p className="mt-4 max-w-lg text-lg text-muted">Your link, 3D printed into a &ldquo;SCAN ME&rdquo; stand. Menu · Website · Facebook · Instagram · Google reviews · WhatsApp · Payment link.</p>
          <p className="mt-6 text-5xl font-extrabold"><span className="text-base font-semibold text-muted">ONLY LKR </span>{BUSINESS.standPriceLkr}<span className="text-base font-medium text-muted"> per stand</span></p>
          <div className="mt-6 flex flex-wrap gap-3"><a href="#quote" className="btn btn-primary btn-lg">Get price &amp; send inquiry</a><a href={`tel:${BUSINESS.phones[0].tel}`} className="btn btn-lg">Call {BUSINESS.phones[0].label}</a></div>
        </div>
        <StandPhoto priority />
      </header>

      <ul className="mt-14 grid grid-cols-2 gap-3 md:grid-cols-4" aria-label="Stand features">
        {[["Raised 3D QR code", "Feels premium, scans fast"], ["Scans fast on any phone", "High black & white contrast"], ["Strong & lightweight", "Built to last on busy tables"], ["Clean black & white", "Fits any décor"]].map(([t, d]) => (
          <li key={t} className="card !p-4"><h2 className="check text-sm font-bold">{t}</h2><p className="mt-1 pl-6 text-xs text-muted">{d}</p></li>
        ))}
      </ul>

      <section className="mt-20" aria-labelledby="see">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <StandCloseup />
          <div>
            <p className="eyebrow">See it on the table</p>
            <h2 id="see" className="mt-2 text-3xl font-bold sm:text-4xl">Looks great. Scans in a second.</h2>
            <p className="mt-3 text-muted">A raised QR code on a clean black & white stand sits quietly on any table or counter, and guests can scan it straight from their seat.</p>
            <ul className="mt-5 grid gap-3 text-sm">
              {["Raised 3D QR code", "Scans fast on any phone", "Strong & lightweight", "Clean black & white design", "Made to order with your own link"].map((f) => <li key={f} className="check">{f}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="mt-20" aria-labelledby="real"><p className="eyebrow">In the real world</p><h2 id="real" className="mb-8 mt-2 text-3xl font-bold sm:text-4xl">On every table, desk and counter</h2><StandGallery /></section>

      <section className="mt-20" aria-labelledby="order"><p className="eyebrow">How to order</p><h2 id="order" className="mb-8 mt-2 text-3xl font-bold sm:text-4xl">Simple. Fast. To your door.</h2><OrderSteps /></section>

      <section className="mt-20" aria-labelledby="print"><p className="eyebrow">What we print</p><h2 id="print" className="mb-8 mt-2 text-3xl font-bold sm:text-4xl">From a single custom piece to bulk orders</h2><WhatWePrint />
        <p className="mt-6 text-sm text-muted">Custom designs · Strong &amp; long-lasting · Bulk orders welcome · Courier islandwide</p></section>

      <section className="mt-20" aria-labelledby="perfect"><p className="eyebrow">Perfect for</p><h2 id="perfect" className="mb-5 mt-2 text-3xl font-bold sm:text-4xl">Any counter, any table</h2>
        <ul className="flex flex-wrap gap-2">{["Restaurants", "Cafés", "Shops", "Salons", "Hotels", "Offices", "Reception counters"].map((p) => <li key={p} className="badge !px-4 !py-2 !text-sm">{p}</li>)}</ul></section>

      <section className="mt-20 scroll-mt-24" id="quote" aria-labelledby="quote-h">
        <div className="mx-auto mb-8 max-w-2xl text-center"><p className="eyebrow">Order inquiry</p><h2 id="quote-h" className="mt-2 text-3xl font-bold sm:text-4xl">Design your stand and get a price</h2><p className="mt-3 text-muted">Design your stand and see it live, choose your country for the courier charge, add your details and send. We confirm everything before you pay.</p></div>
        <OrderInquiry />
      </section>

      <div className="mt-20"><ContactCard /></div>
      <div className="mx-auto mt-20 max-w-3xl"><Faq faqs={faqs} /></div>
    </main>
  );
}
