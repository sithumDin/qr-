import type { ReactNode } from "react";
import { QrGlyph } from "./Visuals";

export const INDUSTRY: Record<string, { codes: string[]; places: string[]; caption: string; uses: [boolean, boolean, boolean, boolean, boolean, boolean] }> = {
  restaurants: { codes: ["Digital menu", "Google review", "WhatsApp order", "WiFi"], places: ["Table tents", "Window", "Takeaway bags", "Bills"], caption: "Scan for menu", uses: [true, true, true, true, true, false] },
  hotels: { codes: ["WiFi", "Digital guide", "Review", "Location"], places: ["Key card", "Reception", "Room desk", "Lobby"], caption: "Free WiFi", uses: [true, true, true, true, true, true] },
  "real-estate": { codes: ["Listing page", "Video tour", "WhatsApp agent", "Location"], places: ["For-sale board", "Brochures", "Window displays", "Business cards"], caption: "See photos & price", uses: [true, false, false, true, true, true] },
  "retail-shops": { codes: ["Product page", "Google review", "WhatsApp", "Social follow"], places: ["Price tags", "Counter", "Shop window", "Packaging"], caption: "Scan for details", uses: [true, true, false, true, false, true] },
  events: { codes: ["Tickets", "Registration", "Schedule & map", "Social"], places: ["Posters", "Entrance", "Programmes", "Badges"], caption: "Get your ticket", uses: [true, false, false, true, true, true] },
  "tuition-classes": { codes: ["WhatsApp enrol", "Sign-up form", "Timetable", "Location"], places: ["Flyers", "Class door", "Notice boards", "Social posts"], caption: "Join the class", uses: [true, false, false, true, true, true] },
  tourism: { codes: ["Tour page", "Map pin", "WhatsApp", "Reviews"], places: ["Signposts", "Brochures", "Hotel desks", "Vehicles"], caption: "Explore more", uses: [true, true, false, true, true, true] },
  salons: { codes: ["Booking link", "WhatsApp", "Instagram", "Google review"], places: ["Mirror card", "Reception", "Receipts", "Window"], caption: "Book your visit", uses: [true, true, true, true, true, false] },
};
export const USE_COLS = ["Page / menu", "Reviews", "WiFi", "WhatsApp", "Booking", "Map"];

const Q = ({ seed, cls = "h-20 w-20" }: { seed: number; cls?: string }) => <QrGlyph seed={seed} className={cls} />;
const Tile = ({ children }: { children: ReactNode }) => <div className="dots-bg relative grid h-full min-h-[14rem] place-items-center overflow-hidden rounded-[inherit] p-6">{children}</div>;
const Tag = ({ children }: { children: ReactNode }) => <p className="text-[10px] font-black uppercase tracking-[.2em]">{children}</p>;

function Scene({ slug }: { slug: string }) {
  const cap = INDUSTRY[slug]?.caption ?? "Scan me";
  switch (slug) {
    case "restaurants":
      return (<Tile>
        <div className="relative">
          <div className="w-40 -rotate-3 rounded-t-[2rem] rounded-b-xl bg-neutral-950 p-4 pb-5 text-center text-white shadow-2xl [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)]">
            <Tag>{cap}</Tag><div className="mx-auto mt-2 w-fit rounded-md bg-white p-1.5 text-black"><Q seed={2} cls="h-20 w-20" /></div>
          </div>
          <div className="absolute -right-12 -top-3 rotate-6 rounded-xl border border-border bg-bg px-3 py-2 text-center shadow-lg"><p className="text-sm text-amber-500">★★★★★</p><p className="text-[10px] font-bold">Review us</p></div>
          <div className="absolute -left-14 bottom-1 -rotate-6 rounded-xl border border-border bg-bg px-3 py-2 shadow-lg"><p className="text-[10px] font-bold">Dish of the day</p><p className="text-xs text-muted">LKR 1,250</p></div>
        </div>
      </Tile>);
    case "hotels":
      return (<Tile>
        <div className="relative w-64 rotate-[-4deg] rounded-2xl bg-neutral-950 p-5 text-white shadow-2xl">
          <div className="flex items-start justify-between"><div><Tag>Room 204</Tag><p className="mt-1 text-2xl font-extrabold">{cap}</p><p className="mt-1 text-xs text-neutral-400">Scan to connect</p></div>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M2 9a15 15 0 0120 0M5.5 12.5a10 10 0 0113 0M9 16a5 5 0 016 0M12 20h.01" /></svg></div>
          <div className="mt-4 flex items-end justify-between"><span className="h-6 w-10 rounded bg-white/15" /><div className="rounded-md bg-white p-1 text-black"><Q seed={6} cls="h-16 w-16" /></div></div>
        </div>
      </Tile>);
    case "real-estate":
      return (<Tile>
        <div className="flex flex-col items-center">
          <div className="w-52 overflow-hidden rounded-lg border-2 border-neutral-950 bg-white text-center text-black shadow-xl">
            <p className="bg-neutral-950 py-1.5 text-sm font-black tracking-[.25em] text-white">FOR SALE</p>
            <div className="mx-auto mt-3 w-fit"><Q seed={13} cls="h-24 w-24" /></div>
            <p className="my-2 text-[11px] font-bold">{cap}</p>
          </div>
          <span className="h-12 w-2 bg-neutral-700" /><span className="h-1.5 w-24 rounded-full bg-fg/20 blur-sm" />
        </div>
      </Tile>);
    case "retail-shops":
      return (<Tile>
        <div className="relative rotate-6">
          <svg className="absolute -top-9 left-1/2 -translate-x-1/2 text-muted" width="60" height="40" viewBox="0 0 60 40" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M30 38C10 30 5 8 20 3M30 38c20-8 25-30 10-35" /></svg>
          <div className="w-44 rounded-2xl bg-white p-4 text-center text-black shadow-2xl ring-1 ring-black/10"><span className="mx-auto mb-2 block h-3 w-3 rounded-full bg-neutral-300 ring-2 ring-neutral-400" />
            <Tag>New in</Tag><div className="mx-auto mt-2 w-fit"><Q seed={17} cls="h-20 w-20" /></div><p className="mt-2 text-sm font-extrabold">LKR 3,490</p><p className="text-[10px] text-neutral-500">{cap}</p></div>
        </div>
      </Tile>);
    case "events":
      return (<Tile>
        <div className="flex -rotate-3 overflow-hidden rounded-2xl bg-neutral-950 text-white shadow-2xl">
          <div className="p-5"><Tag>Admit one</Tag><p className="mt-1 text-2xl font-extrabold leading-tight">Live<br />Night 2026</p><p className="mt-2 text-xs text-neutral-400">{cap}</p></div>
          <div className="relative grid place-items-center border-l-2 border-dashed border-white/30 bg-white p-3 text-black"><Q seed={23} cls="h-20 w-20" /><span className="absolute -left-2.5 -top-2.5 h-5 w-5 rounded-full bg-bg" /><span className="absolute -bottom-2.5 -left-2.5 h-5 w-5 rounded-full bg-bg" /></div>
        </div>
      </Tile>);
    case "tuition-classes":
      return (<Tile>
        <div className="w-48 rotate-2 rounded-2xl bg-white p-4 text-center text-black shadow-2xl ring-1 ring-black/10">
          <div className="mx-auto mb-2 grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-white"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M21 12a9 9 0 01-13.3 7.9L3 21l1.2-4.5A9 9 0 1121 12z" /></svg></div>
          <p className="text-lg font-extrabold leading-tight">A/L Maths<br />New batch</p><div className="mx-auto mt-2 w-fit"><Q seed={31} cls="h-20 w-20" /></div><p className="mt-1 text-[11px] font-bold">{cap}</p>
        </div>
      </Tile>);
    case "tourism":
      return (<Tile>
        <div className="flex items-start gap-3">
          <div className="flex flex-col items-center"><span className="h-3 w-3 rounded-full bg-neutral-700" />
            <div className="mt-1 grid gap-1.5 text-xs font-bold text-white">
              {["Beach →", "← Old Fort", "Tea trail →"].map((t, i) => <span key={t} className={`rounded bg-neutral-950 px-3 py-1.5 shadow ${i === 1 ? "-translate-x-2" : ""}`}>{t}</span>)}
            </div><span className="mt-1 h-16 w-2 bg-neutral-700" /></div>
          <div className="mt-6 w-32 rounded-xl bg-white p-2.5 text-center text-black shadow-xl ring-1 ring-black/10"><Q seed={37} cls="h-24 w-24" /><p className="mt-1 text-[11px] font-bold">{cap}</p></div>
        </div>
      </Tile>);
    default:
      return (<Tile>
        <div className="relative w-44 rounded-[2.5rem] border-[6px] border-neutral-950 bg-white p-4 pb-5 text-center text-black shadow-2xl">
          <Tag>Glow Salon</Tag><p className="mt-1 text-lg font-extrabold leading-tight">{cap}</p><div className="mx-auto mt-2 w-fit"><Q seed={41} cls="h-24 w-24" /></div>
          <span className="absolute -right-3 top-8 rounded-full bg-neutral-950 px-2 py-1 text-[10px] font-bold text-white">✂ 10% off</span>
        </div>
      </Tile>);
  }
}

export function IndustryScene({ slug, className = "" }: { slug: string; className?: string }) {
  return <div role="img" aria-label={`Illustration of a QR code used for ${slug.replace("-", " ")}`} className={`overflow-hidden rounded-[1.5rem] border border-border bg-card ${className}`}><Scene slug={slug} /></div>;
}

const PLACE_ICON = "M5 4h14v16H5zM9 8h6M9 12h6M9 16h3";
export function IndustryHero({ slug }: { slug: string }) {
  const d = INDUSTRY[slug];
  if (!d) return null;
  return (
    <section aria-label="How this industry uses QR codes" className="mt-8 grid gap-4 md:grid-cols-[1fr_1.1fr]">
      <IndustryScene slug={slug} />
      <div className="grid gap-4">
        <div className="card !p-5"><h2 className="text-sm font-bold">Popular QR codes</h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">{d.codes.map((c) => <li key={c} className="check">{c}</li>)}</ul></div>
        <div className="card !p-5"><h2 className="text-sm font-bold">Best places to put them</h2>
          <ul className="mt-3 flex flex-wrap gap-2">{d.places.map((p) => <li key={p} className="badge"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={PLACE_ICON} /></svg>{p}</li>)}</ul></div>
        <p className="rounded-2xl bg-accent-soft px-4 py-3 text-sm font-medium text-accent">Free to create · no watermark · works on every phone camera</p>
      </div>
    </section>
  );
}
