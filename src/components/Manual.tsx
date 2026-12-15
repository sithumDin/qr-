import type { ReactNode } from "react";
import { QrGlyph } from "./Visuals";

const Hot = ({ n, className }: { n: number; className: string }) => <span aria-hidden className={`hot ${className}`}>{n}</span>;

function Browser({ url, children }: { url: string; children: ReactNode }) {
  return (
    <div className="mock">
      <div className="flex items-center gap-2 border-b border-border bg-card px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" />
        <span className="ml-3 flex-1 truncate rounded-md bg-bg px-3 py-1 text-xs text-muted">{url}</span>
      </div>
      {children}
    </div>
  );
}

function Phone({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative aspect-[9/18] w-36 shrink-0 overflow-hidden rounded-[1.8rem] border-[5px] border-fg bg-bg shadow-xl ${className}`}>
      <span className="absolute left-1/2 top-1.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-fg" />
      {children}
    </div>
  );
}

function Step1() {
  return (
    <Browser url="qr.thingsstring.com/qr-code-generator/url">
      <div className="relative grid gap-5 p-5 sm:grid-cols-[1fr_auto]">
        <div className="grid content-start gap-4">
          <div className="relative">
            <p className="mb-1 text-xs font-semibold">Website link</p>
            <div className="flex h-10 items-center rounded-xl border-2 border-fg bg-bg px-3 text-sm">https://mycafe.com/menu<span className="caret" /></div>
            <Hot n={1} className="-right-2 -top-2" />
          </div>
          <div className="relative">
            <p className="mb-1 text-xs font-semibold">Colour</p>
            <div className="flex gap-2">
              {["#000000", "#047857", "#1d4ed8", "#b91c1c", "#7c3aed"].map((c, i) => <span key={c} className={`h-7 w-7 rounded-full ${i === 0 ? "ring-2 ring-fg ring-offset-2 ring-offset-bg" : ""}`} style={{ background: c }} />)}
            </div>
            <Hot n={2} className="-top-2 left-40" />
          </div>
          <div className="flex h-9 w-32 items-center justify-center rounded-xl bg-brand text-xs font-bold text-brand-fg">Download PNG</div>
        </div>
        <div className="relative mx-auto w-fit rounded-2xl border border-border bg-white p-3 text-black shadow-sm">
          <QrGlyph seed={3} className="h-28 w-28" />
          <p className="mt-1 text-center text-[10px] text-neutral-500">Live preview</p>
          <Hot n={3} className="-left-2 -top-2" />
        </div>
      </div>
    </Browser>
  );
}

function Step2() {
  const files = [["PNG", "Screens, slides, social", "qr-menu.png", "1024 × 1024 px"], ["SVG", "Print & large formats", "qr-menu.svg", "Vector · any size"]];
  return (
    <div className="mock dots-bg p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {files.map(([t, d, f, s], i) => (
          <div key={t} className="relative rounded-2xl border border-border bg-bg p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand text-sm font-extrabold text-brand-fg">{t}</span>
              <div className="min-w-0"><p className="truncate text-sm font-bold">{f}</p><p className="text-xs text-muted">{s}</p></div>
            </div>
            <p className="mt-3 text-xs text-muted">{d}</p>
            <div className={`mt-3 flex h-9 items-center justify-center gap-2 rounded-xl text-xs font-bold ${i === 1 ? "bg-brand text-brand-fg" : "border border-border"}`}>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 20h14" /></svg>Download {t}
            </div>
            <Hot n={i + 1} className="-right-2 -top-2" />
          </div>
        ))}
      </div>
      <p className="mt-4 flex items-center gap-2 text-xs font-medium text-accent"><span className="pulse grid h-5 w-5 place-items-center rounded-full bg-accent text-white">✓</span>Saved to your Downloads, no watermark.</p>
    </div>
  );
}

function Step3() {
  return (
    <div className="mock dots-bg relative grid items-center gap-6 p-6 sm:grid-cols-[1fr_auto]">
      <div className="relative mx-auto w-48 rounded-2xl border border-border bg-white p-5 text-center text-black shadow-lg sm:rotate-[-3deg]">
        <p className="text-[10px] font-bold uppercase tracking-[.2em] text-neutral-500">Café Lanka</p>
        <p className="mt-1 text-lg font-extrabold leading-tight">Scan to see<br />today&apos;s menu</p>
        <div className="mx-auto mt-3 w-fit rounded-lg border border-neutral-200 p-1.5"><QrGlyph seed={9} className="h-24 w-24" /></div>
        <p className="mt-2 text-[10px] text-neutral-500">Point your camera here</p>
        <Hot n={1} className="-left-2 -top-2" />
      </div>
      <div className="relative mx-auto">
        <Phone className="sm:-ml-14">
          <div className="absolute inset-0 grid place-items-center bg-neutral-900">
            <div className="relative h-24 w-24 rounded-lg bg-white p-1.5 text-black"><QrGlyph seed={9} className="h-full w-full" />
              {["left-[-6px] top-[-6px] border-l-4 border-t-4", "right-[-6px] top-[-6px] border-r-4 border-t-4", "bottom-[-6px] left-[-6px] border-b-4 border-l-4", "bottom-[-6px] right-[-6px] border-b-4 border-r-4"].map((c) => <span key={c} className={`absolute h-5 w-5 rounded-sm border-accent ${c}`} />)}
              <span className="scanline" />
            </div>
          </div>
          <span className="absolute inset-x-3 bottom-3 rounded-lg bg-white/95 px-2 py-1.5 text-center text-[10px] font-bold text-black">Open “mycafe.com”</span>
        </Phone>
        <Hot n={2} className="-right-2 top-6" />
      </div>
    </div>
  );
}

function Step4() {
  const bars = [30, 44, 38, 62, 55, 80, 72];
  return (
    <div className="mock relative grid gap-4 p-5 sm:grid-cols-2">
      <div className="relative rounded-2xl border border-border bg-bg p-4">
        <div className="flex items-center justify-between"><p className="text-sm font-bold">Table menu</p><span className="badge badge-accent">● Active</span></div>
        <p className="mt-3 text-xs font-semibold text-muted">Destination</p>
        <p className="text-xs text-muted line-through">https://mycafe.com/menu-old</p>
        <div className="mt-1 flex h-9 items-center rounded-xl border-2 border-fg px-3 text-xs">https://mycafe.com/menu-2026</div>
        <div className="mt-3 flex items-center justify-between">
          <span className="flex items-center gap-2 text-xs"><span className="relative h-5 w-9 rounded-full bg-accent"><span className="absolute right-0.5 top-0.5 h-4 w-4 rounded-full bg-white" /></span>Active</span>
          <span className="rounded-lg bg-brand px-3 py-1.5 text-xs font-bold text-brand-fg">Save</span>
        </div>
        <Hot n={1} className="-left-2 -top-2" />
      </div>
      <div className="relative grid content-start gap-3">
        <div className="rounded-2xl border border-border bg-bg p-4">
          <p className="text-xs text-muted">Scans, last 7 days</p>
          <p className="text-2xl font-extrabold">318</p>
          <div className="mt-2 flex h-14 items-end gap-1.5" aria-hidden>{bars.map((b, i) => <span key={i} className="flex-1 rounded-t bg-brand" style={{ height: `${b}%`, opacity: 0.4 + i * 0.1 }} />)}</div>
          <Hot n={2} className="-right-2 -top-2" />
        </div>
        {[["New scan", "London · iPhone", "0.3s"], ["New scan", "Toronto · Android", "0.5s"]].map(([a, b, d]) => (
          <div key={b} className="toast flex items-center gap-3 rounded-xl border border-border bg-bg px-3 py-2 shadow-sm" style={{ animationDelay: d }}>
            <span className="h-2 w-2 rounded-full bg-accent" /><div className="text-xs"><p className="font-bold">{a}</p><p className="text-muted">{b}</p></div><span className="ml-auto text-[10px] text-muted">just now</span>
          </div>
        ))}
      </div>
    </div>
  );
}

const STEPS: { title: string; lead: string; points: string[]; art: ReactNode; tag?: string }[] = [
  { title: "Create", lead: "Type or paste your link and style the code.", points: ["Paste the full address, including https://.", "Pick a dark colour on a light background.", "The preview updates as you type."], art: <Step1 /> },
  { title: "Download", lead: "Choose the file that fits where it will be used.", points: ["PNG for screens, slides and social posts.", "SVG for print: it stays sharp at any size.", "No watermark, no signup for static codes."], art: <Step2 /> },
  { title: "Print & share", lead: "Add a reason to scan and put it where people look.", points: ["Add a call to action like “Scan to see the menu”.", "Leave an empty margin around the code.", "Test with two phones before you print."], art: <Step3 /> },
  { title: "Edit & track", lead: "Dynamic codes stay editable after printing.", points: ["Change the destination, nothing to reprint.", "Pause or resume with one switch.", "See scans by day, country, device and OS."], art: <Step4 />, tag: "Dynamic codes" },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how" className="mx-auto mt-20 max-w-5xl px-4">
      <p className="eyebrow">User guide</p>
      <h2 id="how" className="mt-2 text-3xl font-bold sm:text-4xl">From link to scanned in four steps</h2>
      <p className="mt-3 max-w-2xl text-muted">A quick visual manual. Numbered markers on each screen match the notes beside it.</p>
      <ol className="relative mt-12 grid gap-16">
        <span aria-hidden className="absolute bottom-8 left-5 top-8 hidden w-px bg-border lg:block" />
        {STEPS.map((s, i) => (
          <li key={s.title} className="reveal relative grid items-center gap-8 lg:grid-cols-2 lg:pl-16">
            <span aria-hidden className="absolute left-0 top-0 hidden h-10 w-10 place-items-center rounded-full bg-brand text-sm font-extrabold text-brand-fg ring-8 ring-bg lg:grid">{i + 1}</span>
            <div className={i % 2 ? "lg:order-2" : ""}>
              <p className="flex items-center gap-2 text-sm font-bold text-muted"><span className="grid h-7 w-7 place-items-center rounded-full bg-brand text-xs text-brand-fg lg:hidden">{i + 1}</span>Step {i + 1}{s.tag && <span className="badge badge-accent">{s.tag}</span>}</p>
              <h3 className="mt-1 text-2xl font-extrabold sm:text-3xl">{s.title}</h3>
              <p className="mt-2 text-muted">{s.lead}</p>
              <ul className="mt-4 grid gap-2.5 text-sm">
                {s.points.map((p, k) => (
                  <li key={p} className="flex items-start gap-3"><span aria-hidden className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent text-[11px] font-extrabold text-white">{k + 1}</span><span>{p}</span></li>
                ))}
              </ul>
            </div>
            <div role="img" aria-label={`Illustration of step ${i + 1}: ${s.title}. ${s.lead}`}>{s.art}</div>
          </li>
        ))}
      </ol>
    </section>
  );
}
