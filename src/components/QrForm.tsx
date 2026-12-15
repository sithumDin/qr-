"use client";
import { useActionState, useState } from "react";
import { QrPreview } from "./QrPreview";
import type { QrState } from "@/app/actions/qr";

type Type = "url" | "menu" | "vcard" | "links";
type Item = { name: string; description: string; price: string };
type Section = { name: string; items: Item[] };
type LinkRow = { label: string; url: string };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type AnyData = Record<string, any>;

const blank: Record<Type, AnyData> = {
  url: { url: "" },
  menu: { name: "", description: "", currency: "USD", pdfUrl: "", sections: [{ name: "Mains", items: [{ name: "", description: "", price: "" }] }] },
  vcard: { name: "", company: "", jobTitle: "", phone: "", whatsapp: "", email: "", website: "", address: "", note: "" },
  links: { name: "", bio: "", avatarUrl: "", links: [{ label: "", url: "" }] },
};

function F({ id, label, value, onChange, ...p }: { id: string; label: string; value: string; onChange: (v: string) => void } & Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange" | "value">) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <input id={id} className="input" value={value} onChange={(e) => onChange(e.target.value)} {...p} />
    </div>
  );
}

export function QrForm({ action, initial, qrUrl, submitLabel, defaultType }: {
  defaultType?: Type;
  action: (s: QrState, fd: FormData) => Promise<QrState>;
  initial?: { type: Type; title: string; fgColor: string; bgColor: string; data: AnyData };
  qrUrl: string;
  submitLabel: string;
}) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const [type, setType] = useState<Type>(initial?.type ?? defaultType ?? "url");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [fg, setFg] = useState(initial?.fgColor ?? "#000000");
  const [bg, setBg] = useState(initial?.bgColor ?? "#ffffff");
  const [data, setData] = useState<AnyData>(initial?.data ?? blank[defaultType ?? "url"]);
  const d = (k: string) => (v: string) => setData((s) => ({ ...s, [k]: v }));
  const s = (k: string): string => data[k] ?? "";

  function changeType(t: Type) {
    setType(t);
    setData(blank[t]);
  }
  const sections: Section[] = data.sections ?? [];
  const setSections = (fn: (x: Section[]) => Section[]) => setData((p) => ({ ...p, sections: fn(p.sections) }));
  const links: LinkRow[] = data.links ?? [];
  const setLinks = (fn: (x: LinkRow[]) => LinkRow[]) => setData((p) => ({ ...p, links: fn(p.links) }));

  return (
    <form action={formAction} className="grid gap-8 lg:grid-cols-[1fr_300px]">
      <div className="grid content-start gap-4">
        <input type="hidden" name="type" value={type} />
        <input type="hidden" name="payload" value={JSON.stringify(data)} />
        <input type="hidden" name="fgColor" value={fg} />
        <input type="hidden" name="bgColor" value={bg} />

        {!initial && (
          <div>
            <label htmlFor="qr-type" className="mb-1 block text-sm font-medium">QR type</label>
            <select id="qr-type" className="input" value={type} onChange={(e) => changeType(e.target.value as Type)}>
              <option value="url">URL redirect</option><option value="menu">Digital menu</option><option value="vcard">vCard contact</option><option value="links">Link-in-bio</option>
            </select>
          </div>
        )}
        <F id="qr-title" name="title" label="Title (only you see this)" value={title} onChange={setTitle} required maxLength={100} />

        {type === "url" && <F id="f-url" label="Destination URL" type="url" placeholder="https://example.com" value={s("url")} onChange={d("url")} required />}

        {type === "menu" && (
          <>
            <F id="m-name" label="Restaurant name" value={s("name")} onChange={d("name")} required />
            <F id="m-desc" label="Description" value={s("description")} onChange={d("description")} />
            <div className="grid grid-cols-3 gap-3">
              <F id="m-cur" label="Currency" value={s("currency")} onChange={d("currency")} />
              <div className="col-span-2"><F id="m-pdf" label="PDF menu URL (optional)" type="url" value={s("pdfUrl")} onChange={d("pdfUrl")} /></div>
            </div>
            {sections.map((sec, i) => (
              <fieldset key={i} className="card grid gap-3">
                <legend className="px-1 text-sm font-semibold">Section {i + 1}</legend>
                <div className="flex gap-2">
                  <div className="flex-1"><F id={`s-${i}`} label="Section name" value={sec.name} onChange={(v) => setSections((x) => x.map((y, j) => (j === i ? { ...y, name: v } : y)))} /></div>
                  <button type="button" className="btn btn-danger self-end" onClick={() => setSections((x) => x.filter((_, j) => j !== i))}>Remove</button>
                </div>
                {sec.items.map((it, k) => {
                  const up = (patch: Partial<Item>) => setSections((x) => x.map((y, j) => (j === i ? { ...y, items: y.items.map((z, l) => (l === k ? { ...z, ...patch } : z)) } : y)));
                  return (
                    <div key={k} className="grid gap-2 rounded-lg border border-border p-3 sm:grid-cols-[2fr_1fr_auto]">
                      <F id={`i-${i}-${k}`} label="Item" value={it.name} onChange={(v) => up({ name: v })} />
                      <F id={`p-${i}-${k}`} label="Price" value={it.price} onChange={(v) => up({ price: v })} />
                      <button type="button" className="btn btn-danger self-end" onClick={() => setSections((x) => x.map((y, j) => (j === i ? { ...y, items: y.items.filter((_, l) => l !== k) } : y)))}>×<span className="sr-only">Remove item</span></button>
                      <div className="sm:col-span-3"><F id={`d-${i}-${k}`} label="Description" value={it.description} onChange={(v) => up({ description: v })} /></div>
                    </div>
                  );
                })}
                <button type="button" className="btn" onClick={() => setSections((x) => x.map((y, j) => (j === i ? { ...y, items: [...y.items, { name: "", description: "", price: "" }] } : y)))}>+ Add item</button>
              </fieldset>
            ))}
            <button type="button" className="btn" onClick={() => setSections((x) => [...x, { name: "", items: [{ name: "", description: "", price: "" }] }])}>+ Add section</button>
          </>
        )}

        {type === "vcard" && (
          <div className="grid gap-3 sm:grid-cols-2">
            <F id="v-name" label="Full name" value={s("name")} onChange={d("name")} required />
            <F id="v-co" label="Company" value={s("company")} onChange={d("company")} />
            <F id="v-job" label="Job title" value={s("jobTitle")} onChange={d("jobTitle")} />
            <F id="v-ph" label="Phone" type="tel" value={s("phone")} onChange={d("phone")} />
            <F id="v-wa" label="WhatsApp (e.g. 94771234567)" value={s("whatsapp")} onChange={d("whatsapp")} />
            <F id="v-em" label="Email" type="email" value={s("email")} onChange={d("email")} />
            <F id="v-web" label="Website" type="url" value={s("website")} onChange={d("website")} />
            <F id="v-addr" label="Address" value={s("address")} onChange={d("address")} />
            <div className="sm:col-span-2"><F id="v-note" label="Note" value={s("note")} onChange={d("note")} /></div>
          </div>
        )}

        {type === "links" && (
          <>
            <F id="l-name" label="Display name" value={s("name")} onChange={d("name")} required />
            <F id="l-bio" label="Bio" value={s("bio")} onChange={d("bio")} />
            <F id="l-av" label="Avatar image URL (optional)" type="url" value={s("avatarUrl")} onChange={d("avatarUrl")} />
            {links.map((l, i) => (
              <div key={i} className="grid gap-2 sm:grid-cols-[1fr_2fr_auto]">
                <F id={`ll-${i}`} label="Label" value={l.label} onChange={(v) => setLinks((x) => x.map((y, j) => (j === i ? { ...y, label: v } : y)))} />
                <F id={`lu-${i}`} label="URL" type="url" value={l.url} onChange={(v) => setLinks((x) => x.map((y, j) => (j === i ? { ...y, url: v } : y)))} />
                <button type="button" className="btn btn-danger self-end" onClick={() => setLinks((x) => x.filter((_, j) => j !== i))}>×<span className="sr-only">Remove link</span></button>
              </div>
            ))}
            <button type="button" className="btn" onClick={() => setLinks((x) => [...x, { label: "", url: "" }])}>+ Add link</button>
          </>
        )}

        {state?.error && <p role="alert" className="text-sm font-medium text-danger">{state.error}</p>}
        <button className="btn btn-primary w-fit" disabled={pending}>{pending ? "Saving…" : submitLabel}</button>
      </div>

      <aside className="grid content-start gap-4 lg:sticky lg:top-4">
        <QrPreview value={qrUrl} fg={fg} bg={bg} filename={`qr-${title || "code"}`.replace(/\W+/g, "-")} />
        <div className="flex justify-center gap-4 text-sm">
          <label className="flex items-center gap-2">Colour <input aria-label="Foreground colour" type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-9 w-12" /></label>
          <label className="flex items-center gap-2">Background <input aria-label="Background colour" type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-9 w-12" /></label>
        </div>
        <p className="text-center text-xs text-muted break-all">Encodes {qrUrl}</p>
      </aside>
    </form>
  );
}
