import type { ReactNode } from "react";

type Kind = "Static" | "Static + Dynamic" | "Dynamic";
export const TYPE_META: Record<string, { icon: string; result: string; kind: Kind; group: string }> = {
  url: { icon: "M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1", result: "Opens your website", kind: "Static + Dynamic", group: "Popular" },
  menu: { icon: "M6 3v8a3 3 0 003 3v7M6 3v5M9 3v5M18 3c-2 2-3 5-3 8h3v10", result: "Shows your menu with prices", kind: "Dynamic", group: "Popular" },
  vcard: { icon: "M3 5h18v14H3zM8 11a2 2 0 100-4 2 2 0 000 4zM5 17a3 3 0 016 0M14 9h4M14 13h4", result: "Saves your contact", kind: "Static + Dynamic", group: "Popular" },
  "link-in-bio": { icon: "M4 6h16M4 12h16M4 18h16M2 6h.01M2 12h.01M2 18h.01", result: "Lists all your links", kind: "Dynamic", group: "Popular" },
  whatsapp: { icon: "M21 12a9 9 0 01-13.3 7.9L3 21l1.2-4.5A9 9 0 1121 12zM9 9c0 3 3 6 6 6l1-2-2-1-1 .8a4 4 0 01-2-2l.8-1-1-2z", result: "Opens a WhatsApp chat", kind: "Static", group: "Popular" },
  wifi: { icon: "M2 9a15 15 0 0120 0M5.5 12.5a10 10 0 0113 0M9 16a5 5 0 016 0M12 20h.01", result: "Joins the WiFi network", kind: "Static", group: "Popular" },
  "google-review": { icon: "M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z", result: "Opens your review form", kind: "Static", group: "Social & reviews" },
  facebook: { icon: "M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z", result: "Opens your Facebook page", kind: "Static + Dynamic", group: "Social & reviews" },
  instagram: { icon: "M7 3h10a4 4 0 014 4v10a4 4 0 01-4 4H7a4 4 0 01-4-4V7a4 4 0 014-4zM12 16a4 4 0 100-8 4 4 0 000 8zM17.5 6.5h.01", result: "Opens your Instagram", kind: "Static + Dynamic", group: "Social & reviews" },
  youtube: { icon: "M3 7a3 3 0 013-3h12a3 3 0 013 3v10a3 3 0 01-3 3H6a3 3 0 01-3-3zM10 9l5 3-5 3z", result: "Plays your video", kind: "Static + Dynamic", group: "Social & reviews" },
  pdf: { icon: "M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6", result: "Opens a PDF file", kind: "Static + Dynamic", group: "Files & places" },
  location: { icon: "M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z", result: "Opens the map pin", kind: "Static", group: "Files & places" },
};
export const GROUPS = ["Popular", "Social & reviews", "Files & places"];

export const TypeIcon = ({ slug, className = "h-12 w-12" }: { slug: string; className?: string }) => (
  <span className={`grid shrink-0 place-items-center rounded-2xl bg-brand text-brand-fg ${className}`}>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={TYPE_META[slug]?.icon ?? ""} /></svg>
  </span>
);

const Phone = ({ label, children }: { label: string; children: ReactNode }) => (
  <figure className="w-44 shrink-0 snap-center">
    <div className="relative aspect-[9/17] overflow-hidden rounded-[2rem] border-[6px] border-fg bg-bg shadow-xl">
      <span className="absolute left-1/2 top-1.5 z-10 h-1.5 w-12 -translate-x-1/2 rounded-full bg-fg" />
      <div className="flex h-full flex-col pt-6 text-[10px]">{children}</div>
    </div>
    <figcaption className="mt-3 text-center text-sm font-semibold">{label}</figcaption>
  </figure>
);

export function ScanResults() {
  return (
    <div className="-mx-4 flex snap-x gap-6 overflow-x-auto px-4 pb-4 md:justify-center" role="list" aria-label="What happens after a scan">
      <div role="listitem"><Phone label="Link → website">
        <div className="mx-2 rounded-md bg-card px-2 py-1 text-center text-muted">mycafe.com</div>
        <div className="mt-2 flex-1 bg-gradient-to-b from-card to-bg p-3"><div className="h-16 rounded-lg bg-brand" /><div className="mt-3 h-2.5 w-3/4 rounded bg-border" /><div className="mt-1.5 h-2.5 w-1/2 rounded bg-border" /><div className="mt-4 grid h-7 place-items-center rounded-md bg-accent font-bold text-white">Book a table</div></div>
      </Phone></div>
      <div role="listitem"><Phone label="WiFi → connected">
        <div className="grid flex-1 place-items-center bg-card p-3"><div className="w-full rounded-2xl bg-bg p-3 text-center shadow-lg"><svg className="mx-auto" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M2 9a15 15 0 0120 0M5.5 12.5a10 10 0 0113 0M9 16a5 5 0 016 0M12 20h.01" /></svg><p className="mt-1 text-xs font-bold">Join “Cafe Guest”?</p><p className="text-muted">Password filled in</p><div className="mt-3 grid h-7 place-items-center rounded-lg bg-brand font-bold text-brand-fg">Join</div></div></div>
      </Phone></div>
      <div role="listitem"><Phone label="vCard → contact saved">
        <div className="flex-1 bg-card p-3 text-center"><div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-brand text-lg font-extrabold text-brand-fg">A</div><p className="mt-2 text-xs font-bold">Amal Perera</p><p className="text-muted">Owner · Café Lanka</p><div className="mt-3 grid gap-1.5">{["Call", "WhatsApp", "Email"].map((x) => <span key={x} className="rounded-md bg-bg py-1.5 font-semibold">{x}</span>)}</div><div className="mt-3 grid h-7 place-items-center rounded-md bg-accent font-bold text-white">Save contact</div></div>
      </Phone></div>
      <div role="listitem"><Phone label="WhatsApp → chat opens">
        <div className="flex-1 bg-[#e9efe9] p-3 dark:bg-card"><div className="rounded-md bg-emerald-600 px-2 py-1.5 font-bold text-white">Café Lanka</div><div className="ml-auto mt-4 w-4/5 rounded-xl rounded-tr-sm bg-emerald-100 p-2 text-black">Hi! I&apos;d like to reserve a table for 4 at 7 pm.</div><div className="mt-3 grid h-7 place-items-center rounded-full bg-emerald-600 font-bold text-white">Send ➤</div></div>
      </Phone></div>
    </div>
  );
}
