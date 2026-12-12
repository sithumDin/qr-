import Link from "next/link";
import type { ReactNode } from "react";
import Image from "next/image";
import { BUSINESS, STAND_PATH, WHATSAPP_URL } from "@/lib/business";

const Icon = ({ d }: { d: string }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={d} /></svg>
);

const PHOTO = "/images/ceylon3d-qr-stand-restaurant.jpg";
const ALT = "Black 3D printed QR code table stand with a raised QR code and the words SCAN ME on a restaurant table";
const CHIPS = ["Menu", "Google reviews", "WhatsApp", "Payment link", "Instagram"];

/** Real product photo with floating badges. */
export function StandPhoto({ className = "max-w-sm", priority = false, chips = true }: { className?: string; priority?: boolean; chips?: boolean }) {
  return (
    <figure className={`relative mx-auto w-full ${className}`}>
      <div className="relative overflow-hidden rounded-[1.75rem] border border-border shadow-2xl">
        <Image src={PHOTO} alt={ALT} width={1080} height={1350} priority={priority} sizes="(min-width: 1024px) 380px, 90vw" className="h-auto w-full" />
        <span className="absolute left-4 top-4 rounded-full bg-black/80 px-3 py-1.5 text-xs font-bold text-white backdrop-blur">ONLY LKR {BUSINESS.standPriceLkr}</span>
        <span className="absolute bottom-4 left-4 right-4 rounded-2xl bg-white/90 px-4 py-2.5 text-center text-xs font-semibold text-black backdrop-blur">Raised 3D QR · Scans fast on any phone</span>
      </div>
      {chips && (
        <ul className="mt-4 flex flex-wrap justify-center gap-2" aria-label="Links you can put on a stand">
          {CHIPS.map((c) => <li key={c} className="badge">{c}</li>)}
        </ul>
      )}
    </figure>
  );
}

/** Two real-life photos: restaurant and office. */
export function StandGallery() {
  const items = [
    { src: PHOTO, alt: ALT, w: 1080, h: 1350, title: "Restaurants & cafés", note: "Menu, reviews and payments right on the table", cls: "md:row-span-2", ratio: "aspect-[4/5]" },
    { src: "/images/ceylon3d-qr-stand-office.jpg", alt: "Black 3D printed QR code stand with SCAN ME on an office desk next to a laptop and coffee", w: 1400, h: 1400, title: "Offices & reception counters", note: "Website, WhatsApp and Google review links", cls: "", ratio: "aspect-square" },
  ];
  return (
    <ul className="grid gap-4 sm:grid-cols-2" aria-label="QR code stands in use">
      {items.map((i) => (
        <li key={i.title} className="group relative overflow-hidden rounded-[1.75rem] border border-border shadow-lg">
          <div className={`relative w-full ${i.ratio}`}>
            <Image src={i.src} alt={i.alt} fill sizes="(min-width: 768px) 45vw, 92vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
          </div>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16 text-white">
            <p className="text-lg font-bold">{i.title}</p><p className="text-sm opacity-80">{i.note}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Zoomed crop of the same photo, with manual-style callouts. */
export function StandCloseup() {
  const notes: [string, string, string][] = [["1", "Raised 3D QR code", "left-[8%] top-[10%]"], ["2", "Clean “SCAN ME” lettering", "left-[14%] bottom-[14%]"], ["3", "Strong, lightweight body", "right-[8%] top-[48%]"]];
  return (
    <figure className="relative aspect-square w-full overflow-hidden rounded-[1.75rem] border border-border shadow-xl">
      <Image src={PHOTO} alt="Close-up of the raised QR code and SCAN ME lettering on the 3D printed stand" fill sizes="(min-width: 1024px) 460px, 90vw" className="object-cover" style={{ transform: "scale(2.5)", transformOrigin: "74% 76%" }} />
      {notes.map(([n, t, pos]) => (
        <span key={n} className={`absolute ${pos} flex items-center gap-2 rounded-full bg-white/95 py-1 pl-1 pr-3 text-xs font-bold text-black shadow-lg`}><span className="grid h-5 w-5 place-items-center rounded-full bg-accent text-[11px] text-white">{n}</span>{t}</span>
      ))}
    </figure>
  );
}

export const OrderButtons = ({ size = "btn-lg" }: { size?: string }) => (
  <div className="flex flex-wrap gap-3">
    <a href={WHATSAPP_URL} className={`btn btn-primary ${size}`} rel="noopener noreferrer">Order on WhatsApp</a>
    <a href={`tel:${BUSINESS.phones[0].tel}`} className={`btn ${size}`}>Call {BUSINESS.phones[0].label}</a>
  </div>
);

const WHAT: [string, string, string, string][] = [
  ["01", "QR code table stands", "Menus, reviews, pages & payment links", "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM20 14v3M14 20h3M20 20h1"],
  ["02", "Business displays", "Name boards, signs & counter pieces", "M3 5h18v11H3zM8 21h8M12 16v5"],
  ["03", "Custom parts", "Replacement parts & prototypes", "M12 15a3 3 0 100-6 3 3 0 000 6zM19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1A1.7 1.7 0 004.6 9a1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"],
  ["04", "Gifts & décor", "Personalised items made to order", "M20 12v9H4v-9M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 110-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 100-5C13 2 12 7 12 7z"],
];
export function WhatWePrint() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {WHAT.map(([n, t, d, icon]) => (
        <li key={n} className="card card-hover relative">
          <span className="absolute right-5 top-4 text-3xl font-extrabold text-border" aria-hidden>{n}</span>
          <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand text-brand-fg"><Icon d={icon} /></span>
          <h3 className="font-semibold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p>
        </li>
      ))}
    </ul>
  );
}

const STEPS: [string, string, string, string][] = [
  ["Step 01", "Send your link", "Message your URL by WhatsApp or Facebook.", "M21 12a8 8 0 01-11.8 7L3 21l2-5.6A8 8 0 1121 12z"],
  ["Step 02", "We print it", "We make your QR code and 3D print your stand.", "M6 9V2h12v7M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2M6 14h12v8H6z"],
  ["Step 03", "Courier to you", "Delivered to your doorstep, anywhere in Sri Lanka.", "M1 6h13v10H1zM14 10h4l3 3v3h-7M6 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z"],
];
export function OrderSteps() {
  return (
    <ol className="relative grid gap-4 md:grid-cols-3">
      <span aria-hidden className="absolute left-[16%] right-[16%] top-9 hidden border-t-2 border-dashed border-border md:block" />
      {STEPS.map(([s, t, d, icon]) => (
        <li key={s} className="card card-hover relative text-center">
          <span className="relative z-10 mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-brand text-brand-fg ring-8 ring-card"><Icon d={icon} /></span>
          <p className="eyebrow">{s}</p><h3 className="mt-1 text-lg font-bold">{t}</h3><p className="mt-1 text-sm text-muted">{d}</p>
        </li>
      ))}
    </ol>
  );
}

export function ContactCard() {
  return (
    <section aria-labelledby="contact" className="card card-dark !p-8 sm:!p-10">
      <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.2em] opacity-70">Order yours today</p>
          <h2 id="contact" className="mt-2 text-3xl font-extrabold sm:text-4xl">Call or WhatsApp us with your link</h2>
          <p className="mt-3 opacity-80">{BUSINESS.name} · Made in Sri Lanka. Delivered islandwide.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={WHATSAPP_URL} rel="noopener noreferrer" className="btn btn-lg !border-transparent !bg-white !text-black">WhatsApp us</a>
            {BUSINESS.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="btn btn-lg !border-white/30 !bg-transparent !text-inherit">{p.label}</a>)}
          </div>
        </div>
        <dl className="grid gap-3 text-sm">
          {([["Web", BUSINESS.web], ["Facebook", BUSINESS.facebook], ["Visit", BUSINESS.address]] as [string, string][]).map(([k, v]) => (
            <div key={k} className="rounded-xl border border-white/15 px-4 py-3"><dt className="text-xs uppercase tracking-wider opacity-60">{k}</dt><dd className="font-semibold">{v}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Home page: compact secondary offer below the main generator. */
export function ServiceTeaser(): ReactNode {
  return (
    <section aria-labelledby="svc" className="mx-auto mt-24 max-w-5xl px-4">
      <div className="card grid items-center gap-8 !p-6 sm:!p-8 md:grid-cols-[260px_1fr]">
        <StandPhoto className="max-w-[260px]" chips={false} />
        <div>
          <p className="eyebrow">Also from {BUSINESS.name}</p>
          <h2 id="svc" className="mt-2 text-2xl font-extrabold sm:text-3xl">Want a physical QR stand for your table?</h2>
          <p className="mt-3 text-muted">Already made your QR code? We can 3D print it into a strong, clean black &amp; white &ldquo;SCAN ME&rdquo; stand and courier it anywhere in Sri Lanka. Perfect for restaurants, cafés, shops, salons, hotels and offices.</p>
          <ul className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
            {["Raised 3D QR code", "Scans fast on any phone", "Strong & lightweight", "Bulk orders welcome"].map((f) => <li key={f} className="check">{f}</li>)}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <p className="text-2xl font-extrabold"><span className="text-xs font-semibold text-muted">FROM LKR </span>{BUSINESS.standPriceLkr}<span className="text-sm font-medium text-muted"> / stand</span></p>
            <Link href={`${STAND_PATH}#quote`} className="btn btn-primary">Get a quote</Link>
            <Link href={STAND_PATH} className="btn">See stands</Link>
            <a href={WHATSAPP_URL} rel="noopener noreferrer" className="btn">Order on WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}
