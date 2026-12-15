import type { ReactNode } from "react";

/** Decorative QR-like glyph (not scannable). Deterministic so server and client render the same. */
export function QrGlyph({ size = 25, seed = 7, className = "h-24 w-24", grad, round }: { size?: number; seed?: number; className?: string; grad?: [string, string]; round?: boolean }) {
  const gid = `qg${seed}`;
  const cells: ReactNode[] = [];
  let s = seed;
  const rnd = () => ((s = (s * 1664525 + 1013904223) % 4294967296) / 4294967296);
  const inFinder = (x: number, y: number) => (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) if (!inFinder(x, y) && rnd() > 0.52) cells.push(<rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" rx={round ? 0.4 : 0} />);
  const finder = (x: number, y: number) => (
    <g key={`f${x}${y}`} transform={`translate(${x} ${y})`}>
      <path fillRule="evenodd" d="M0 0h7v7H0zM1 1v5h5V1z" />
      <rect x="2" y="2" width="3" height="3" />
    </g>
  );
  return (
    <svg viewBox={`-1 -1 ${size + 2} ${size + 2}`} className={className} fill={grad ? `url(#${gid})` : "currentColor"} role="img" aria-label="Illustration of a QR code" shapeRendering={round ? "geometricPrecision" : "crispEdges"}>
      {grad && <defs><linearGradient id={gid} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={grad[0]} /><stop offset="1" stopColor={grad[1]} /></linearGradient></defs>}
      {cells}{finder(0, 0)}{finder(size - 7, 0)}{finder(0, size - 7)}
    </svg>
  );
}

const Arrow = ({ label, dashed, animate }: { label?: string; dashed?: boolean; animate?: boolean }) => (
  <div className="flex flex-col items-center gap-1 text-muted" aria-hidden>
    <svg width="44" height="14" viewBox="0 0 44 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray={dashed || animate ? "4 4" : undefined} className={animate ? "flow" : undefined}><path d="M2 7h38M34 2l6 5-6 5" /></svg>
    {label && <span className="text-[10px] font-semibold uppercase tracking-wider">{label}</span>}
  </div>
);

const Node = ({ title, sub, tone = "plain" }: { title: string; sub: string; tone?: "plain" | "strong" | "accent" }) => (
  <div className={`min-w-0 rounded-xl border px-3 py-2.5 text-center ${tone === "strong" ? "border-brand bg-brand text-brand-fg" : tone === "accent" ? "border-transparent bg-accent-soft text-accent" : "border-border bg-bg"}`}>
    <p className="truncate text-sm font-bold">{title}</p>
    <p className={`truncate text-xs ${tone === "plain" ? "text-muted" : "opacity-80"}`}>{sub}</p>
  </div>
);

export function StaticVsDynamic() {
  const rows: [string, string, string][] = [
    ["Price", "Free", "Free"],
    ["Signup needed", "No", "Free account"],
    ["Expires", "Never", "Never"],
    ["Edit link after printing", "No", "Yes, any time"],
    ["Scan analytics", "No", "Yes: country, device, OS"],
    ["Pause / resume", "No", "Yes"],
    ["Works without our servers", "Yes, always", "Needs our short link"],
  ];
  return (
    <section aria-labelledby="sd" className="mx-auto mt-20 max-w-5xl px-4">
      <p className="eyebrow">Static vs dynamic</p>
      <h2 id="sd" className="mt-2 text-3xl font-bold sm:text-4xl">Two kinds of QR code. Both free.</h2>
      <p className="mt-3 max-w-2xl text-muted">Static codes hold your address inside the pattern. Dynamic codes point to a short link you control, so you can change where they go after you print.</p>
      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <figure className="card">
          <figcaption className="mb-5 flex items-center justify-between"><span className="font-bold">Static QR code</span><span className="badge">Fixed</span></figcaption>
          <div className="grid grid-cols-[auto_auto_1fr] items-center gap-3">
            <QrGlyph seed={11} className="h-20 w-20" />
            <Arrow label="Direct" />
            <Node title="yourwebsite.com" sub="Baked into the code" />
          </div>
          <p className="mt-5 text-sm text-muted">Works forever and needs no server. Best for WiFi, text and links that will never move.</p>
        </figure>
        <figure className="card card-dark">
          <figcaption className="mb-5 flex items-center justify-between"><span className="font-bold">Dynamic QR code</span><span className="badge badge-accent">Editable</span></figcaption>
          <div className="grid grid-cols-[auto_auto_1fr_auto_1fr] items-center gap-2 sm:gap-3">
            <QrGlyph seed={29} className="h-16 w-16 rounded-md bg-white p-1 text-black" />
            <Arrow animate />
            <Node title="/r/Ab3dE9x" sub="Short link + stats" tone="accent" />
            <Arrow animate />
            <Node title="Any page" sub="You choose, change later" tone="plain" />
          </div>
          <p className="muted mt-5 text-sm">Reprint nothing. Update the destination, pause the code, and see every scan. Best for menus, posters and packaging.</p>
        </figure>
      </div>
      <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[32rem] text-left text-sm">
          <caption className="sr-only">Static and dynamic QR codes compared</caption>
          <thead className="bg-card"><tr><th scope="col" className="p-3 font-semibold">Feature</th><th scope="col" className="p-3 font-semibold">Static</th><th scope="col" className="p-3 font-semibold">Dynamic</th></tr></thead>
          <tbody>
            {rows.map(([f, a, b]) => (
              <tr key={f} className="border-t border-border"><th scope="row" className="p-3 font-medium">{f}</th><td className="p-3 text-muted">{a}</td><td className="p-3 font-medium">{b}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export function PrintTips() {
  const tips: [string, string][] = [
    ["Keep a quiet zone", "Leave an empty margin of at least 4 modules on every side."],
    ["Strong contrast", "Dark code on a light background. Avoid light-on-dark and low-contrast colours."],
    ["Add a call to action", "“Scan to book a table” gets far more scans than an anonymous square."],
    ["Test before printing", "Scan the file with two different phones before it goes to the printer."],
  ];
  return (
    <section aria-labelledby="print" className="mx-auto mt-20 max-w-5xl px-4">
      <p className="eyebrow">Print it right</p>
      <h2 id="print" className="mt-2 text-3xl font-bold sm:text-4xl">Codes that scan first time</h2>
      <div className="mt-8 grid items-center gap-8 md:grid-cols-[auto_1fr]">
        <figure className="mx-auto w-fit">
          <div className="relative rounded-2xl border-2 border-dashed border-muted p-8">
            <span className="absolute left-1/2 top-1.5 -translate-x-1/2 rounded-full bg-bg px-2 text-[10px] font-bold uppercase tracking-wider text-muted">Quiet zone</span>
            <div className="rounded-lg bg-white p-2 text-black shadow-sm"><QrGlyph seed={5} className="h-36 w-36" /></div>
            <p className="mt-4 text-center text-sm font-bold">Scan to book a table</p>
          </div>
          <figcaption className="mt-2 text-center text-xs text-muted">Illustration only, not a scannable code</figcaption>
        </figure>
        <ul className="grid gap-3 sm:grid-cols-2">
          {tips.map(([t, d]) => (
            <li key={t} className="card !p-4"><h3 className="check text-sm font-semibold">{t}</h3><p className="mt-1 pl-6 text-sm text-muted">{d}</p></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AnalyticsPreview() {
  const days = [14, 22, 18, 30, 26, 41, 38, 33, 52, 47, 61, 58, 72, 66];
  const max = Math.max(...days);
  const dev: [string, number][] = [["Mobile", 82], ["Desktop", 12], ["Tablet", 6]];
  const geo: [string, number][] = [["United States", 41], ["United Kingdom", 22], ["India", 14]];
  return (
    <section aria-labelledby="an" className="mx-auto mt-20 max-w-5xl px-4">
      <p className="eyebrow">Scan analytics</p>
      <h2 id="an" className="mt-2 text-3xl font-bold sm:text-4xl">See who scans, where and on what</h2>
      <p className="mt-3 max-w-2xl text-muted">Every dynamic code gets its own dashboard: total scans, the last 30 days, countries, devices and operating systems. Bots and link previews are filtered out.</p>
      <figure className="card mt-8 !p-0 overflow-hidden shadow-sm">
        <div className="flex items-center gap-2 border-b border-border px-5 py-3 text-xs text-muted">
          <span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" /><span className="h-2.5 w-2.5 rounded-full bg-border" />
          <span className="ml-2">Dashboard · Table menu</span><span className="badge ml-auto">Sample data</span>
        </div>
        <div className="grid gap-6 p-5 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <div className="grid grid-cols-3 gap-3">
              {[["All time", "1,284"], ["Last 30 days", "538"], ["Today", "47"]].map(([l, v]) => (
                <div key={l} className="rounded-xl border border-border bg-bg p-3"><p className="text-xs text-muted">{l}</p><p className="text-2xl font-extrabold">{v}</p></div>
              ))}
            </div>
            <div className="mt-5 flex h-36 items-end gap-1.5" role="img" aria-label="Bar chart of daily scans over the last 14 days, trending upward">
              {days.map((d, i) => <div key={i} className="flex-1 rounded-t-md bg-brand" style={{ height: `${(d / max) * 100}%`, opacity: 0.35 + (i / days.length) * 0.65 }} />)}
            </div>
            <p className="mt-2 text-xs text-muted">Scans per day, last 14 days</p>
          </div>
          <div className="grid content-start gap-5">
            {[["Devices", dev], ["Countries", geo]].map(([title, rows]) => (
              <div key={title as string}>
                <h3 className="mb-2 text-sm font-semibold">{title as string}</h3>
                <ul className="grid gap-2 text-sm">
                  {(rows as [string, number][]).map(([k, n]) => (
                    <li key={k}><div className="flex justify-between"><span>{k}</span><span className="text-muted">{n}%</span></div><div className="h-1.5 rounded bg-border" role="presentation"><div className="h-full rounded bg-accent" style={{ width: `${n}%` }} /></div></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </figure>
    </section>
  );
}

export function UseCaseStrip() {
  const items: [string, string][] = [["Restaurants", "Menu on every table"], ["Shops", "Product & review links"], ["Events", "Tickets & sign-up"], ["Real estate", "Listings & video tours"], ["Business cards", "Save contact in one tap"]];
  return (
    <ul className="mx-auto mt-16 flex max-w-5xl flex-wrap justify-center gap-3 px-4" aria-label="Where QR codes are used">
      {items.map(([t, d]) => <li key={t} className="badge !px-4 !py-2"><strong>{t}</strong><span className="font-normal text-muted">· {d}</span></li>)}
    </ul>
  );
}
