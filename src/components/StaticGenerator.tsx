"use client";
import { useState } from "react";
import Link from "next/link";
import { QrPreview } from "./QrPreview";

type Mode = "url" | "text" | "wifi" | "whatsapp" | "vcard" | "location";
const wesc = (s: string) => s.replace(/([\;,:"])/g, "\\$1");

function Field({ id, label, ...p }: { id: string; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <input id={id} className="input" {...p} />
    </div>
  );
}

export function StaticGenerator({ mode = "url", placeholder = "https://example.com" }: { mode?: Mode; placeholder?: string }) {
  const [f, setF] = useState<Record<string, string>>({ sec: "WPA" });
  const [fg, setFg] = useState("#111827");
  const [bg, setBg] = useState("#ffffff");
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.value }));
  const v = (k: string) => (f[k] ?? "").trim();

  let value = "";
  if (mode === "url" || mode === "text") value = v("main");
  if (mode === "wifi" && v("ssid")) value = `WIFI:T:${f.sec === "nopass" ? "nopass" : f.sec};S:${wesc(v("ssid"))};P:${wesc(f.pass ?? "")};;`;
  if (mode === "whatsapp" && v("num")) value = `https://wa.me/${v("num").replace(/\D/g, "")}${v("msg") ? `?text=${encodeURIComponent(v("msg"))}` : ""}`;
  if (mode === "location" && v("lat") && v("lng")) value = `geo:${v("lat")},${v("lng")}`;
  if (mode === "vcard" && v("name"))
    value = ["BEGIN:VCARD", "VERSION:3.0", `FN:${v("name")}`, v("org") && `ORG:${v("org")}`, v("phone") && `TEL:${v("phone")}`, v("email") && `EMAIL:${v("email")}`, v("site") && `URL:${v("site")}`, "END:VCARD"].filter(Boolean).join("\n");

  return (
    <section aria-label="QR code generator" className="card grid gap-6 md:grid-cols-[1fr_auto]">
      <form className="grid content-start gap-3" onSubmit={(e) => e.preventDefault()}>
        {(mode === "url" || mode === "text") && <Field id="g-main" label={mode === "url" ? "Website link" : "Text"} type={mode === "url" ? "url" : "text"} placeholder={placeholder} value={f.main ?? ""} onChange={set("main")} />}
        {mode === "wifi" && (
          <>
            <Field id="g-ssid" label="Network name (SSID)" value={f.ssid ?? ""} onChange={set("ssid")} />
            <Field id="g-pass" label="Password" value={f.pass ?? ""} onChange={set("pass")} />
            <div>
              <label htmlFor="g-sec" className="mb-1 block text-sm font-medium">Security</label>
              <select id="g-sec" className="input" value={f.sec} onChange={set("sec")}>
                <option value="WPA">WPA/WPA2</option><option value="WEP">WEP</option><option value="nopass">None</option>
              </select>
            </div>
          </>
        )}
        {mode === "whatsapp" && (
          <>
            <Field id="g-num" label="WhatsApp number (e.g. 94771234567)" inputMode="numeric" placeholder="94771234567" value={f.num ?? ""} onChange={set("num")} />
            <Field id="g-msg" label="Pre-filled message (optional)" value={f.msg ?? ""} onChange={set("msg")} />
          </>
        )}
        {mode === "location" && (
          <>
            <Field id="g-lat" label="Latitude" inputMode="decimal" placeholder="6.9271" value={f.lat ?? ""} onChange={set("lat")} />
            <Field id="g-lng" label="Longitude" inputMode="decimal" placeholder="79.8612" value={f.lng ?? ""} onChange={set("lng")} />
          </>
        )}
        {mode === "vcard" && (
          <>
            <Field id="g-name" label="Full name" value={f.name ?? ""} onChange={set("name")} />
            <Field id="g-org" label="Company" value={f.org ?? ""} onChange={set("org")} />
            <Field id="g-phone" label="Phone" type="tel" value={f.phone ?? ""} onChange={set("phone")} />
            <Field id="g-email" label="Email" type="email" value={f.email ?? ""} onChange={set("email")} />
            <Field id="g-site" label="Website" type="url" value={f.site ?? ""} onChange={set("site")} />
          </>
        )}
        <div className="flex gap-4">
          <label className="flex items-center gap-2 text-sm">Colour <input aria-label="Foreground colour" type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-9 w-12 rounded border border-border" /></label>
          <label className="flex items-center gap-2 text-sm">Background <input aria-label="Background colour" type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-9 w-12 rounded border border-border" /></label>
        </div>
        <p className="rounded-lg border border-border p-3 text-sm text-muted">
          <strong className="text-fg">Want to edit it later and track scans?</strong>{" "}
          <Link href="/signup" className="font-semibold text-brand underline">Create a free dynamic QR</Link>
        </p>
      </form>
      <QrPreview value={value} fg={fg} bg={bg} disabled={!value} filename={`qr-${mode}`} />
    </section>
  );
}
