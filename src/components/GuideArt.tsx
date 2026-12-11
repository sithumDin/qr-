import type { ReactNode } from "react";
import { QrGlyph } from "./Visuals";
import type { Guide } from "@/content/types";

export const META: Record<string, { cat: string; label: string }> = {
  "static-vs-dynamic-qr-codes": { cat: "Basics", label: "Static vs dynamic" },
  "how-to-make-a-qr-menu-for-your-restaurant": { cat: "How-to", label: "QR menu" },
  "qr-code-size-and-print-guidelines": { cat: "Print", label: "Size & print" },
  "how-to-track-qr-code-scans": { cat: "Analytics", label: "Scan tracking" },
  "best-places-to-put-a-qr-code-for-your-business": { cat: "Strategy", label: "Placement" },
  "qr-codes-that-never-expire": { cat: "Basics", label: "Never expires" },
};
export const slugify = (s: string) => s.toLowerCase().replace(/^\d+\.\s*/, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const readMinutes = (g: Guide) => {
  const words = [g.intro, ...g.sections.flatMap((s) => [s.h, ...(s.p ?? []), ...(s.list ?? [])]), ...(g.steps?.map((x) => x.text) ?? [])].join(" ").split(/\s+/).length;
  return Math.max(2, Math.round(words / 200));
};

const Pill = ({ children, dark }: { children: ReactNode; dark?: boolean }) => <span className={`rounded-full px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider ${dark ? "bg-neutral-950 text-white" : "bg-white text-black ring-1 ring-black/10"}`}>{children}</span>;
const Q = ({ seed, cls = "h-20 w-20" }: { seed: number; cls?: string }) => <QrGlyph seed={seed} className={cls} />;

export function GuideCover({ slug, className = "" }: { slug: string; className?: string }) {
  let art: ReactNode;
  switch (slug) {
    case "static-vs-dynamic-qr-codes":
      art = (<div className="flex items-center gap-4 sm:gap-6">
        <div className="grid justify-items-center gap-2 rounded-2xl bg-white p-3 text-black shadow-xl"><Q seed={3} /><Pill dark>Static</Pill></div>
        <span className="text-3xl font-black text-muted" aria-hidden>≠</span>
        <div className="grid justify-items-center gap-2 rounded-2xl bg-white p-3 text-black shadow-xl"><Q seed={19} /><Pill>Dynamic</Pill><span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-700">/r/Ab3dE9x</span></div>
      </div>); break;
    case "how-to-make-a-qr-menu-for-your-restaurant":
      art = (<div className="flex items-end gap-4">
        <div className="w-28 rounded-[1.4rem] border-4 border-neutral-950 bg-white p-2.5 text-black shadow-xl">
          <p className="text-[9px] font-extrabold">Café Lanka</p>{["Rice & curry", "Kottu", "Iced tea"].map((d, i) => <div key={d} className="mt-1.5 flex justify-between text-[8px]"><span>{d}</span><b>{[850, 1100, 350][i]}</b></div>)}<div className="mt-2 h-4 rounded bg-emerald-500" /></div>
        <div className="w-24 -rotate-3 rounded-t-3xl rounded-b-lg bg-neutral-950 p-2.5 text-center text-white shadow-xl [clip-path:polygon(8%_0,92%_0,100%_100%,0_100%)]"><p className="text-[8px] font-black tracking-widest">SCAN FOR MENU</p><div className="mx-auto mt-1 w-fit rounded bg-white p-1 text-black"><Q seed={8} cls="h-14 w-14" /></div></div>
      </div>); break;
    case "qr-code-size-and-print-guidelines":
      art = (<div className="relative rounded-xl bg-white p-4 text-black shadow-xl">
        <Q seed={12} cls="h-24 w-24" />
        <span className="absolute -top-5 left-4 right-4 flex items-center text-[10px] font-bold" aria-hidden><i className="h-px flex-1 bg-current" /><span className="mx-1 rounded bg-accent px-1.5 text-white">2.5 cm</span><i className="h-px flex-1 bg-current" /></span>
        <span className="absolute -right-8 bottom-4 top-4 flex flex-col items-center text-[10px] font-bold" aria-hidden><i className="w-px flex-1 bg-fg" /><span className="my-1 rounded bg-accent px-1 py-0.5 text-white [writing-mode:vertical-rl]">2.5 cm</span><i className="w-px flex-1 bg-fg" /></span>
      </div>); break;
    case "how-to-track-qr-code-scans":
      art = (<div className="w-52 rounded-2xl bg-white p-4 text-black shadow-xl"><p className="text-[10px] text-neutral-500">Scans · last 14 days</p><p className="text-2xl font-extrabold">538</p>
        <div className="mt-2 flex h-16 items-end gap-1" aria-hidden>{[30, 42, 36, 60, 52, 80, 70, 88].map((h, i) => <span key={i} className="flex-1 rounded-t bg-neutral-950" style={{ height: `${h}%`, opacity: 0.4 + i * 0.08 }} />)}</div>
        <div className="mt-2 flex gap-1"><Pill>Mobile 82%</Pill><Pill>LK 74%</Pill></div></div>); break;
    case "best-places-to-put-a-qr-code-for-your-business":
      art = (<div className="grid grid-cols-3 gap-2.5">{["Window", "Table", "Receipt", "Bag", "Card", "Van"].map((p, i) => <div key={p} className="grid w-20 justify-items-center gap-1 rounded-xl bg-white p-2 text-black shadow-lg"><Q seed={30 + i} cls="h-10 w-10" /><span className="text-[9px] font-bold">{p}</span></div>)}</div>); break;
    default:
      art = (<div className="flex items-center gap-4"><div className="rounded-2xl bg-white p-3 text-black shadow-xl"><Q seed={44} cls="h-24 w-24" /></div><span className="text-7xl font-black leading-none" aria-hidden>∞</span></div>);
  }
  return <div aria-hidden className={`dots-bg relative grid min-h-[13rem] place-items-center overflow-hidden rounded-[1.5rem] border border-border bg-card p-6 ${className}`}>{art}</div>;
}

/* ---------- per-guide infographics ---------- */
const Box = ({ title, children }: { title: string; children: ReactNode }) => (
  <figure className="my-8 rounded-[1.5rem] border border-border bg-card p-5 sm:p-7"><figcaption className="mb-5 text-xs font-extrabold uppercase tracking-[.15em] text-muted">{title}</figcaption>{children}</figure>
);

function SizeGuide() {
  const rows: [string, number][] = [["50 cm", 5], ["1 m", 10], ["2 m", 20]];
  const sw: [string, string, string, boolean][] = [["#000000", "#ffffff", "Dark on light", true], ["#ffffff", "#000000", "Inverted", false], ["#f5a9b8", "#ffffff", "Pastel", false], ["#dc2626", "#ffffff", "Red on white", false]];
  return (
    <Box title="Size, distance and contrast at a glance">
      <div className="grid gap-8 md:grid-cols-2">
        <div>
          <p className="mb-3 text-sm font-bold">The 10:1 distance rule</p>
          <ul className="grid gap-3">{rows.map(([d, w]) => (
            <li key={d} className="grid grid-cols-[4rem_1fr] items-center gap-3 text-sm"><span className="font-semibold">{d}</span>
              <span className="flex items-center gap-2"><span className="h-4 rounded bg-brand" style={{ width: `${w * 4}%` }} /><span className="text-xs text-muted">≥ {w} cm wide</span></span></li>))}
          </ul>
          <p className="mt-4 text-xs text-muted">Scanning distance ÷ 10 = minimum code width.</p>
        </div>
        <div>
          <p className="mb-3 text-sm font-bold">Contrast that scans</p>
          <ul className="grid grid-cols-4 gap-2">{sw.map(([fg, bg, l, ok]) => (
            <li key={l} className="text-center"><div className="relative rounded-lg border border-border p-1.5" style={{ background: bg, color: fg }}><QrGlyph seed={5} className="h-full w-full" />
              <span className={`absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full text-[11px] font-extrabold text-white ${ok ? "bg-accent" : "bg-danger"}`} aria-label={ok ? "Good" : "Avoid"}>{ok ? "✓" : "✕"}</span></div><p className="mt-1.5 text-[11px] font-semibold">{l}</p></li>))}
          </ul>
        </div>
      </div>
    </Box>
  );
}

function MenuMock() {
  const sections: [string, [string, string][]][] = [["Mains", [["Rice & curry", "850"], ["Chicken kottu", "1,100"]]], ["Drinks", [["Iced tea", "350"], ["Fresh lime", "300"]]]];
  return (
    <Box title="What guests see after scanning (example)">
      <div className="grid items-center gap-6 sm:grid-cols-[auto_1fr]">
        <div className="mx-auto w-48 rounded-[1.8rem] border-[5px] border-fg bg-bg p-3 shadow-xl"><p className="text-sm font-extrabold">Café Lanka</p><p className="text-[10px] text-muted">Prices in LKR</p>
          {sections.map(([s, items]) => <div key={s} className="mt-3"><p className="border-b border-border pb-1 text-[11px] font-bold">{s}</p>{items.map(([n, p]) => <p key={n} className="mt-1.5 flex justify-between text-[10px]"><span>{n}</span><b>{p}</b></p>)}</div>)}</div>
        <ul className="grid gap-3 text-sm">{["One printed code on every table", "Edit prices and mark items sold out any time", "No app to install: the phone camera opens it", "Scan counts show which tables use it most"].map((t) => <li key={t} className="check">{t}</li>)}</ul>
      </div>
    </Box>
  );
}

function PlacementMap({ g }: { g: Guide }) {
  const items = g.sections.filter((s) => /^\d+\./.test(s.h));
  return (
    <Box title="12 placements at a glance">
      <ol className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">{items.map((s) => (
        <li key={s.h}><a href={`#${slugify(s.h)}`} className="flex h-full items-center gap-2.5 rounded-xl border border-border bg-bg p-3 text-xs font-semibold transition-colors hover:border-fg"><span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand text-[11px] font-extrabold text-brand-fg">{s.h.match(/^\d+/)?.[0]}</span>{s.h.replace(/^\d+\.\s*/, "")}</a></li>))}
      </ol>
    </Box>
  );
}

function ExpiryCompare() {
  const cols: [string, string, string, boolean][] = [["Static QR", "Works forever", "Data lives inside the image. Nothing to switch off.", true], ["Trial / paid dynamic", "Stops when the plan ends", "Printed codes go dead if the trial or subscription lapses.", false], ["Our dynamic QR", "Free, no plan to lapse", "No trial, no subscription, no scan limit.", true]];
  return (
    <Box title="Which QR codes can expire?">
      <ul className="grid gap-3 md:grid-cols-3">{cols.map(([t, h, d, ok]) => (
        <li key={t} className={`rounded-2xl border p-4 ${ok ? "border-border bg-bg" : "border-danger/40 bg-bg"}`}><span className={`mb-3 grid h-8 w-8 place-items-center rounded-full text-sm font-extrabold text-white ${ok ? "bg-accent" : "bg-danger"}`} aria-hidden>{ok ? "✓" : "✕"}</span><p className="font-bold">{t}</p><p className={`text-sm font-semibold ${ok ? "text-accent" : "text-danger"}`}>{h}</p><p className="mt-1 text-xs text-muted">{d}</p></li>))}
      </ul>
    </Box>
  );
}

export function GuideInfographic({ g }: { g: Guide }) {
  switch (g.slug) {
    case "qr-code-size-and-print-guidelines": return <SizeGuide />;
    case "how-to-make-a-qr-menu-for-your-restaurant": return <MenuMock />;
    case "best-places-to-put-a-qr-code-for-your-business": return <PlacementMap g={g} />;
    case "qr-codes-that-never-expire": return <ExpiryCompare />;
    default: return null;
  }
}
