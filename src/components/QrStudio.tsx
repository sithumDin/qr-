"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { QrGlyph } from "./Visuals";
import type QRCodeStyling from "qr-code-styling";
import type { Options } from "qr-code-styling";

type Mode = "url" | "text" | "email" | "phone" | "sms" | "wifi" | "whatsapp" | "vcard" | "location";

const TABS: { mode: Mode; label: string; icon: string }[] = [
  { mode: "url", label: "Link", icon: "M10 13a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 11a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1" },
  { mode: "text", label: "Text", icon: "M4 6h16M4 12h16M4 18h10" },
  { mode: "email", label: "Email", icon: "M3 6h18v12H3zM3 6l9 7 9-7" },
  { mode: "phone", label: "Call", icon: "M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" },
  { mode: "sms", label: "SMS", icon: "M21 12a8 8 0 01-11.8 7L3 21l2-5.6A8 8 0 1121 12z" },
  { mode: "wifi", label: "WiFi", icon: "M2 9a15 15 0 0120 0M5.5 12.5a10 10 0 0113 0M9 16a5 5 0 016 0M12 20h.01" },
  { mode: "whatsapp", label: "WhatsApp", icon: "M21 12a9 9 0 01-13.3 7.9L3 21l1.2-4.5A9 9 0 1121 12zM9 9c0 3 3 6 6 6l1-2-2-1-1 .8a4 4 0 01-2-2l.8-1-1-2z" },
  { mode: "vcard", label: "vCard", icon: "M3 5h18v14H3zM8 11a2 2 0 100-4 2 2 0 000 4zM5 17a3 3 0 016 0M14 9h4M14 13h4" },
  { mode: "location", label: "Location", icon: "M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z" },
];
const DYNAMIC = [["Menu", "/dashboard/new?type=menu"], ["Link-in-bio", "/dashboard/new?type=links"]] as const;

const DOTS = ["square", "dots", "rounded", "extra-rounded", "classy", "classy-rounded"] as const;
const CORNERS = ["square", "extra-rounded", "dot"] as const;
type Dot = (typeof DOTS)[number];
type Corner = (typeof CORNERS)[number];
type Tpl = { name: string; fg: string; bg: string; dots: Dot; corner: Corner; grad?: [string, string] };
// All templates are dark-on-light so every phone camera can scan them.
const TEMPLATES: Tpl[] = [
  { name: "Classic", fg: "#000000", bg: "#ffffff", dots: "square", corner: "square" },
  { name: "Rounded", fg: "#0a0a0a", bg: "#ffffff", dots: "rounded", corner: "extra-rounded" },
  { name: "Dots", fg: "#111827", bg: "#ffffff", dots: "dots", corner: "dot" },
  { name: "Ink", fg: "#1e293b", bg: "#f1f5f9", dots: "classy-rounded", corner: "extra-rounded" },
  { name: "Emerald", fg: "#065f46", bg: "#ecfdf5", dots: "extra-rounded", corner: "extra-rounded" },
  { name: "Forest", fg: "#14532d", bg: "#f7fee7", dots: "classy", corner: "square" },
  { name: "Ocean", fg: "#1d4ed8", bg: "#f0f9ff", dots: "rounded", corner: "extra-rounded", grad: ["#1d4ed8", "#0891b2"] },
  { name: "Cyan tech", fg: "#0e7490", bg: "#ecfeff", dots: "square", corner: "dot" },
  { name: "Royal", fg: "#5b21b6", bg: "#faf5ff", dots: "dots", corner: "dot", grad: ["#5b21b6", "#be185d"] },
  { name: "Rose", fg: "#9f1239", bg: "#fff1f2", dots: "rounded", corner: "extra-rounded" },
  { name: "Sunset", fg: "#b91c1c", bg: "#fff7ed", dots: "classy-rounded", corner: "extra-rounded", grad: ["#b91c1c", "#c2410c"] },
  { name: "Amber", fg: "#854d0e", bg: "#fffbeb", dots: "extra-rounded", corner: "square", grad: ["#854d0e", "#b45309"] },
  { name: "Ceylon", fg: "#7f1d1d", bg: "#fffbeb", dots: "classy", corner: "extra-rounded", grad: ["#7f1d1d", "#92400e"] },
  { name: "Mono pop", fg: "#000000", bg: "#fde047", dots: "square", corner: "dot" },
];
const wesc = (s: string) => s.replace(/([\;,:"])/g, "\\$1");

function lum(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

function Field({ id, label, ...p }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <input id={id} className="input" {...p} />
    </div>
  );
}
const Seg = <T extends string>({ label, value, options, onChange }: { label: string; value: T; options: readonly T[]; onChange: (v: T) => void }) => (
  <div>
    <p className="mb-1.5 text-sm font-medium">{label}</p>
    <div className="flex flex-wrap gap-1.5" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(o)} className={`rounded-lg border px-2.5 py-1.5 text-xs font-semibold capitalize transition-colors ${value === o ? "border-brand bg-brand text-brand-fg" : "border-border hover:border-fg"}`}>{o.replace("-", " ")}</button>
      ))}
    </div>
  </div>
);

export function QrStudio({ mode: initial = "url", placeholder = "https://example.com", showTabs = true }: { mode?: Mode | "text"; placeholder?: string; showTabs?: boolean }) {
  const [mode, setMode] = useState<Mode>(initial as Mode);
  const [f, setF] = useState<Record<string, string>>({ sec: "WPA" });
  const [fg, setFg] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const [dots, setDots] = useState<Dot>("square");
  const [corner, setCorner] = useState<Corner>("square");
  const [grad, setGrad] = useState<[string, string] | null>(null);
  const [tpl, setTpl] = useState("Classic");
  const [logo, setLogo] = useState("");
  const [logoErr, setLogoErr] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const qr = useRef<QRCodeStyling | null>(null);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }));
  const v = (k: string) => (f[k] ?? "").trim();

  const value = useMemo(() => {
    switch (mode) {
      case "url": { const u = v("main"); return u && !/^[a-z][a-z0-9+.-]*:/i.test(u) && /\./.test(u) ? `https://${u}` : u; }
      case "text": return v("main");
      case "email": return v("to") ? `mailto:${v("to")}${v("subject") || v("body") ? `?subject=${encodeURIComponent(v("subject"))}&body=${encodeURIComponent(v("body"))}` : ""}` : "";
      case "phone": return v("tel") ? `tel:${v("tel").replace(/[^\d+]/g, "")}` : "";
      case "sms": return v("tel") ? `SMSTO:${v("tel").replace(/[^\d+]/g, "")}:${f.msg ?? ""}` : "";
      case "wifi": return v("ssid") ? `WIFI:T:${f.sec === "nopass" ? "nopass" : f.sec};S:${wesc(v("ssid"))};P:${wesc(f.pass ?? "")};;` : "";
      case "whatsapp": return v("num") ? `https://wa.me/${v("num").replace(/\D/g, "")}${v("msg") ? `?text=${encodeURIComponent(v("msg"))}` : ""}` : "";
      case "location": return v("lat") && v("lng") ? `geo:${v("lat")},${v("lng")}` : "";
      case "vcard": return v("name") ? ["BEGIN:VCARD", "VERSION:3.0", `FN:${v("name")}`, v("org") && `ORG:${v("org")}`, v("phone") && `TEL:${v("phone")}`, v("email") && `EMAIL:${v("email")}`, v("site") && `URL:${v("site")}`, "END:VCARD"].filter(Boolean).join("\n") : "";
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, f]);

  const opts = (size: number): Options => ({
    width: size, height: size, type: "canvas", margin: Math.round(size / 16),
    data: value || "https://example.com",
    qrOptions: { errorCorrectionLevel: logo ? "H" : "M" },
    dotsOptions: grad ? { type: dots, gradient: { type: "linear", rotation: Math.PI / 4, colorStops: [{ offset: 0, color: grad[0] }, { offset: 1, color: grad[1] }] } } : { color: fg, type: dots },
    cornersSquareOptions: { color: fg, type: corner },
    cornersDotOptions: { color: fg, type: corner === "dot" ? "dot" : "square" },
    backgroundOptions: { color: bg },
    image: logo || undefined,
    imageOptions: { margin: 4, imageSize: 0.3, hideBackgroundDots: true },
  });

  useEffect(() => {
    let off = false;
    (async () => {
      const { default: QRCodeStyling } = await import("qr-code-styling");
      if (off || !box.current) return;
      if (!qr.current) { qr.current = new QRCodeStyling(opts(512)); qr.current.append(box.current); const c = box.current.querySelector("canvas"); if (c) { c.style.width = "100%"; c.style.height = "auto"; c.setAttribute("aria-label", "Generated QR code preview"); } }
      else qr.current.update(opts(512));
    })();
    return () => { off = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, fg, bg, dots, corner, logo, grad]);

  async function download(ext: "png" | "svg") {
    const { default: QRCodeStyling } = await import("qr-code-styling");
    const o = opts(1024); o.type = ext === "svg" ? "svg" : "canvas";
    await new QRCodeStyling(o).download({ name: `qr-${mode}`, extension: ext });
  }
  function onLogo(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; setLogoErr("");
    if (!file) return;
    if (!file.type.startsWith("image/")) return setLogoErr("Please choose an image file.");
    if (file.size > 500_000) return setLogoErr("Logo must be under 500 KB.");
    const r = new FileReader(); r.onload = () => setLogo(String(r.result)); r.readAsDataURL(file);
  }

  function applyTpl(t: Tpl) { setTpl(t.name); setFg(t.fg); setBg(t.bg); setDots(t.dots); setCorner(t.corner); setGrad(t.grad ?? null); }
  const manual = <T,>(fn: (v: T) => void) => (v: T) => { setTpl(""); setGrad(null); fn(v); };
  const ratio = contrast(fg, bg);
  const weak = ratio < 3 || lum(fg) > lum(bg);
  const empty = !value;

  return (
    <section aria-label="QR code generator" className="card !p-0 overflow-hidden shadow-xl">
      {showTabs && (
        <div className="border-b border-border bg-card px-3 pt-3">
          <div role="tablist" aria-label="QR code type" className="flex gap-1 overflow-x-auto pb-3">
            {TABS.map((t) => (
              <button key={t.mode} role="tab" aria-selected={mode === t.mode} onClick={() => setMode(t.mode)} className={`flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors ${mode === t.mode ? "bg-brand text-brand-fg" : "text-muted hover:bg-bg hover:text-fg"}`}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={t.icon} /></svg>{t.label}
              </button>
            ))}
            <span aria-hidden className="mx-1 w-px shrink-0 bg-border" />
            {DYNAMIC.map(([l, h]) => <Link key={l} href={h} className="flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold text-muted hover:bg-bg hover:text-fg">{l}<span className="badge badge-accent !px-1.5 !py-0 !text-[10px]">Dynamic</span></Link>)}
          </div>
        </div>
      )}

      <div className="grid gap-8 p-5 sm:p-8 md:grid-cols-[1fr_320px]">
        <form className="grid content-start gap-5" onSubmit={(e) => e.preventDefault()}>
          <div className="grid gap-3">
            {(mode === "url" || mode === "text") && <Field id="g-main" label={mode === "url" ? "Website link" : "Your text"} type="text" inputMode={mode === "url" ? "url" : undefined} placeholder={mode === "url" ? placeholder : "Type anything"} value={f.main ?? ""} onChange={set("main")} />}
            {mode === "email" && (<><Field id="g-to" label="Email address" type="email" value={f.to ?? ""} onChange={set("to")} /><Field id="g-sub" label="Subject (optional)" value={f.subject ?? ""} onChange={set("subject")} /><Field id="g-body" label="Message (optional)" value={f.body ?? ""} onChange={set("body")} /></>)}
            {(mode === "phone" || mode === "sms") && (<><Field id="g-tel" label="Phone number" type="tel" placeholder="+94771234567" value={f.tel ?? ""} onChange={set("tel")} />{mode === "sms" && <Field id="g-smsg" label="Message" value={f.msg ?? ""} onChange={set("msg")} />}</>)}
            {mode === "wifi" && (
              <>
                <Field id="g-ssid" label="Network name (SSID)" value={f.ssid ?? ""} onChange={set("ssid")} />
                <Field id="g-pass" label="Password" value={f.pass ?? ""} onChange={set("pass")} />
                <div><label htmlFor="g-sec" className="mb-1 block text-sm font-medium">Security</label>
                  <select id="g-sec" className="input" value={f.sec} onChange={set("sec")}><option value="WPA">WPA/WPA2</option><option value="WEP">WEP</option><option value="nopass">None</option></select></div>
              </>
            )}
            {mode === "whatsapp" && (<><Field id="g-num" label="WhatsApp number (e.g. 94771234567)" inputMode="numeric" placeholder="94771234567" value={f.num ?? ""} onChange={set("num")} /><Field id="g-msg" label="Pre-filled message (optional)" value={f.msg ?? ""} onChange={set("msg")} /></>)}
            {mode === "location" && (<div className="grid grid-cols-2 gap-3"><Field id="g-lat" label="Latitude" inputMode="decimal" placeholder="6.9271" value={f.lat ?? ""} onChange={set("lat")} /><Field id="g-lng" label="Longitude" inputMode="decimal" placeholder="79.8612" value={f.lng ?? ""} onChange={set("lng")} /></div>)}
            {mode === "vcard" && (<><Field id="g-name" label="Full name" value={f.name ?? ""} onChange={set("name")} /><div className="grid gap-3 sm:grid-cols-2"><Field id="g-org" label="Company" value={f.org ?? ""} onChange={set("org")} /><Field id="g-phone" label="Phone" type="tel" value={f.phone ?? ""} onChange={set("phone")} /><Field id="g-email" label="Email" type="email" value={f.email ?? ""} onChange={set("email")} /><Field id="g-site" label="Website" value={f.site ?? ""} onChange={set("site")} /></div></>)}
          </div>

          <div>
            <div className="mb-2 flex items-center justify-between"><p className="text-sm font-bold">Templates</p><p className="text-xs text-muted">{TEMPLATES.length} styles · tap to apply</p></div>
            <ul className="grid grid-cols-4 gap-2 sm:grid-cols-5 lg:grid-cols-7" role="radiogroup" aria-label="QR code templates">
              {TEMPLATES.map((t) => (
                <li key={t.name}>
                  <button type="button" role="radio" aria-checked={tpl === t.name} onClick={() => applyTpl(t)} className={`group w-full rounded-xl border-2 p-1.5 text-center transition-all ${tpl === t.name ? "border-fg shadow-md" : "border-border hover:border-muted"}`}>
                    <span className="block overflow-hidden rounded-lg p-1.5" style={{ background: t.bg, color: t.fg }}>
                      <QrGlyph seed={4 + TEMPLATES.indexOf(t)} className="h-full w-full" grad={t.grad} round={t.dots !== "square" && t.dots !== "classy"} />
                    </span>
                    <span className="mt-1 block truncate text-[11px] font-semibold">{t.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <fieldset className="grid gap-4 rounded-2xl border border-border p-4">
            <legend className="px-2 text-sm font-bold">Design</legend>
            <Seg label="Pattern" value={dots} options={DOTS} onChange={(v) => { setTpl(""); setDots(v); }} />
            <Seg label="Corners" value={corner} options={CORNERS} onChange={(v) => { setTpl(""); setCorner(v); }} />
            <div className="flex flex-wrap items-center gap-5">
              <label className="flex items-center gap-2 text-sm">Colour <input aria-label="Foreground colour" type="color" value={fg} onChange={(e) => manual(setFg)(e.target.value)} className="h-9 w-12 cursor-pointer rounded border border-border" /></label>
              <label className="flex items-center gap-2 text-sm">Background <input aria-label="Background colour" type="color" value={bg} onChange={(e) => { setTpl(""); setBg(e.target.value); }} className="h-9 w-12 cursor-pointer rounded border border-border" /></label>
              <div className="flex items-center gap-2 text-sm">
                <label className="btn !px-3 !py-1.5 text-xs">Add logo<input type="file" accept="image/*" onChange={onLogo} className="sr-only" /></label>
                {logo && <button type="button" className="text-xs text-muted underline" onClick={() => setLogo("")}>Remove</button>}
              </div>
            </div>
            {logoErr && <p role="alert" className="text-xs font-medium text-danger">{logoErr}</p>}
            {weak && <p role="status" className="rounded-lg bg-accent-soft px-3 py-2 text-xs font-medium text-accent">Low contrast: use a dark code on a light background so phones can scan it.</p>}
            {logo && <p className="text-xs text-muted">Your logo stays in your browser and is never uploaded. We raise error correction so the code still scans.</p>}
          </fieldset>
        </form>

        <aside className="grid content-start justify-items-center gap-4 md:sticky md:top-20">
          <div className={`w-full max-w-[280px] overflow-hidden rounded-2xl border border-border p-0 shadow-sm transition-opacity ${empty ? "opacity-40" : ""}`} style={{ background: bg }}><div ref={box} /></div>
          <div className="grid w-full max-w-[280px] grid-cols-2 gap-2">
            <button type="button" onClick={() => download("png")} disabled={empty} className="btn btn-primary">Download PNG</button>
            <button type="button" onClick={() => download("svg")} disabled={empty} className="btn">Download SVG</button>
          </div>
          <p className="max-w-[280px] text-center text-xs text-muted">Free forever · no watermark · never expires</p>
          <p className="w-full max-w-[280px] rounded-xl border border-border p-3 text-center text-xs text-muted"><strong className="text-fg">Need to edit it later or track scans?</strong><br /><Link href="/signup" className="font-semibold text-fg underline underline-offset-4">Make a free dynamic QR</Link></p>
        </aside>
      </div>
    </section>
  );
}
