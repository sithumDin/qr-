"use client";
import { useActionState, useMemo, useState } from "react";
import { COUNTRIES } from "@/content/postage";
import { BUSINESS } from "@/lib/business";
import { MAX_PACKETS, REGISTRATION_FEE, quoteShipping } from "@/lib/postage";
import { sendInquiry, type InquiryState } from "@/app/actions/inquiry";
import { StandPreview } from "./StandPreview";

const TEMPLATES = [
  { id: "scan", name: "Scan me", caption: "SCAN ME", hint: "Any link" },
  { id: "menu", name: "Menu", caption: "SCAN FOR MENU", hint: "Your menu link" },
  { id: "review", name: "Reviews", caption: "REVIEW US", hint: "Google review link" },
  { id: "pay", name: "Payment", caption: "SCAN TO PAY", hint: "Payment link" },
  { id: "whatsapp", name: "WhatsApp", caption: "CHAT ON WHATSAPP", hint: "wa.me link" },
  { id: "follow", name: "Follow us", caption: "FOLLOW US", hint: "Instagram / Facebook link" },
] as const;
const BODIES = [["Black", "#0a0a0a"], ["Graphite", "#3f3f46"], ["White", "#f5f5f4"], ["Navy", "#1e3a8a"], ["Forest", "#14532d"]] as const;

const lkr = (n: number) => `LKR ${n.toLocaleString("en-US")}`;
const COUNTRY_NAMES = ["Sri Lanka", ...COUNTRIES.map((c) => c.name).sort((a, b) => a.localeCompare(b))];

function Field({ id, label, hint, ...p }: { id: string; label: string; hint?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <input id={id} className="input" {...p} />
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
const StepHead = ({ n, title }: { n: number; title: string }) => (
  <h3 className="mb-4 flex items-center gap-3 text-lg font-bold"><span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-brand text-sm font-extrabold text-brand-fg">{n}</span>{title}</h3>
);

export function OrderInquiry() {
  const [country, setCountry] = useState("");
  const [qty, setQty] = useState(1);
  const [registered, setRegistered] = useState(false);
  const [f, setF] = useState({ name: "", email: "", phone: "", address: "", link: "", message: "", consent: false });
  const [tpl, setTpl] = useState<(typeof TEMPLATES)[number]>(TEMPLATES[0]);
  const [caption, setCaption] = useState<string>(TEMPLATES[0].caption);
  const [business, setBusiness] = useState("");
  const [body, setBody] = useState<(typeof BODIES)[number]>(BODIES[0]);
  const [sentTo, setSentTo] = useState("");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF((s) => ({ ...s, [k]: e.target.type === "checkbox" ? (e.target as HTMLInputElement).checked : e.target.value }));
  const [state, action, pending] = useActionState(async (prev: InquiryState, fd: FormData) => { setSentTo(String(fd.get("email") ?? "")); return sendInquiry(prev, fd); }, undefined);

  const weightG = qty * BUSINESS.standWeightG + BUSINESS.packagingG;
  const ship = useMemo(() => quoteShipping(country, weightG, registered), [country, weightG, registered]);
  const stands = qty * BUSINESS.standPriceLkr;
  const foreign = country && country !== "Sri Lanka";

  if (state?.ok) {
    const wa = `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(`Hi Ceylon 3D, I just sent inquiry ${state.ok.ref} for ${qty} stand(s) to ${country}.`)}`;
    return (
      <div role="status" className="card mx-auto max-w-2xl text-center !p-8 sm:!p-10">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-accent text-3xl text-white">✓</span>
        <h3 className="mt-5 text-2xl font-extrabold">Inquiry sent. Thank you!</h3>
        <p className="mt-2 text-muted">We&apos;ll contact you on WhatsApp or email to confirm your price and delivery{sentTo && <> (we use <strong className="text-fg">{sentTo}</strong>)</>}.</p>
        <dl className="mx-auto mt-6 grid max-w-sm gap-2 rounded-2xl border border-border bg-bg p-4 text-left text-sm">
          <div className="flex justify-between"><dt className="text-muted">Reference</dt><dd className="font-mono font-bold">{state.ok.ref}</dd></div>
          <div className="flex justify-between gap-4"><dt className="text-muted">Estimate</dt><dd className="text-right font-semibold">{state.ok.total}</dd></div>
        </dl>
        <div className="mt-6 flex flex-wrap justify-center gap-3"><a href={wa} rel="noopener noreferrer" className="btn btn-primary">Message us on WhatsApp</a><button type="button" className="btn" onClick={() => window.location.reload()}>New inquiry</button></div>
      </div>
    );
  }

  return (
    <form action={action} className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <input type="hidden" name="country" value={country} />
      <input type="hidden" name="quantity" value={qty} />
      {registered && <input type="hidden" name="registered" value="on" />}
      <input type="hidden" name="template" value={tpl.name} /><input type="hidden" name="caption" value={caption} /><input type="hidden" name="businessName" value={business} /><input type="hidden" name="bodyColor" value={body[0]} /><input type="hidden" name="link" value={f.link} />

      <div className="grid gap-6">
        <section className="card" aria-labelledby="s0">
          <StepHead n={1} title="Design your stand" />
          <div className="grid gap-6 md:grid-cols-[1fr_17rem]">
            <div className="grid content-start gap-4">
              <div>
                <p className="mb-2 text-sm font-medium" id="tpl-l">Template</p>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="tpl-l">
                  {TEMPLATES.map((t) => (
                    <button key={t.id} type="button" role="radio" aria-checked={tpl.id === t.id} onClick={() => { setTpl(t); setCaption(t.caption); }} className={`rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${tpl.id === t.id ? "border-brand bg-brand text-brand-fg" : "border-border hover:border-fg"}`}>{t.name}</button>
                  ))}
                </div>
              </div>
              <Field id="d-link" label="Your link (becomes the QR code)" placeholder={tpl.hint} value={f.link} onChange={set("link")} hint="Menu, website, Facebook, Instagram, Google reviews, WhatsApp or a payment link." />
              <div className="grid gap-4 sm:grid-cols-2">
                <Field id="d-cap" label="Text on the stand" maxLength={20} value={caption} onChange={(e) => setCaption(e.target.value.toUpperCase())} />
                <Field id="d-biz" label="Business name (optional)" maxLength={40} placeholder="Café Lanka" value={business} onChange={(e) => setBusiness(e.target.value)} />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium" id="body-l">Stand colour</p>
                <div className="flex flex-wrap gap-2" role="radiogroup" aria-labelledby="body-l">
                  {BODIES.map((b) => (
                    <button key={b[0]} type="button" role="radio" aria-checked={body[0] === b[0]} aria-label={b[0]} title={b[0]} onClick={() => setBody(b)} className={`h-9 w-9 rounded-full border border-border ${body[0] === b[0] ? "ring-2 ring-fg ring-offset-2 ring-offset-bg" : ""}`} style={{ background: b[1] }} />
                  ))}
                  <span className="ml-1 self-center text-xs text-muted">{body[0]} · other colours on request</span>
                </div>
              </div>
            </div>
            <StandPreview link={f.link} caption={caption} business={business} body={body[1]} />
          </div>
        </section>

        <section className="card" aria-labelledby="s1">
          <StepHead n={2} title="Where should we deliver?" />
          <label htmlFor="country" className="mb-1 block text-sm font-medium">Country</label>
          <select id="country" required className="input" value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="" disabled>Choose a country…</option>
            {COUNTRY_NAMES.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          {foreign && ship.kind === "rate" && <p className="mt-2 text-xs text-muted">Postal zone: <strong className="text-fg">Group {ship.group}</strong> · Air Mail</p>}
          <div className="mt-5">
            <p className="mb-1 text-sm font-medium" id="qty-l">Number of stands</p>
            <div className="flex items-center gap-3" role="group" aria-labelledby="qty-l">
              <button type="button" className="btn !h-11 !w-11 !p-0 text-lg" aria-label="Fewer" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <input aria-label="Quantity" inputMode="numeric" className="input !w-24 text-center text-lg font-bold" value={qty} onChange={(e) => setQty(Math.min(1000, Math.max(1, parseInt(e.target.value.replace(/\D/g, "")) || 1)))} />
              <button type="button" className="btn !h-11 !w-11 !p-0 text-lg" aria-label="More" onClick={() => setQty((q) => Math.min(1000, q + 1))}>+</button>
              <span className="text-sm text-muted">× {lkr(BUSINESS.standPriceLkr)}</span>
            </div>
            {qty >= 10 && <p className="mt-2 text-xs font-medium text-accent">Bulk order? Mention it in your message and we&apos;ll quote a better price.</p>}
          </div>
          {foreign && (
            <label className="mt-5 flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={registered} onChange={(e) => setRegistered(e.target.checked)} /><span>Registered shipping with tracking <span className="text-muted">(+{lkr(REGISTRATION_FEE)} per packet)</span></span></label>
          )}
        </section>

        <section className="card" aria-labelledby="s2">
          <StepHead n={3} title="Your details" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="name" name="name" label="Full name" autoComplete="name" required maxLength={100} value={f.name} onChange={set("name")} />
            <Field id="email" name="email" type="email" label="Email" autoComplete="email" required value={f.email} onChange={set("email")} />
            <Field id="phone" name="phone" type="tel" label="Phone / WhatsApp" autoComplete="tel" placeholder="+94 77 123 4567" required value={f.phone} onChange={set("phone")} hint="Include your country code." />
          </div>
          <div className="mt-4"><label htmlFor="address" className="mb-1 block text-sm font-medium">Delivery address</label><textarea id="address" name="address" required rows={3} maxLength={300} autoComplete="street-address" className="input" value={f.address} onChange={set("address")} /></div>
          <div className="mt-4"><label htmlFor="message" className="mb-1 block text-sm font-medium">Message (optional)</label><textarea id="message" name="message" rows={2} maxLength={1000} className="input" placeholder="Bulk quantity, special requests, questions…" value={f.message} onChange={set("message")} /></div>
          <label className="mt-4 flex items-start gap-2 text-sm text-muted"><input type="checkbox" name="consent" required className="mt-1" checked={f.consent} onChange={set("consent")} />I agree that {BUSINESS.name} may contact me about this inquiry using the details above.</label>
        </section>
      </div>

      <aside className="card card-dark lg:sticky lg:top-24" aria-labelledby="sum">
        <h3 id="sum" className="text-lg font-bold">Your estimate</h3>
        <dl className="mt-4 grid gap-3 text-sm">
          <div className="flex justify-between gap-4"><dt className="opacity-70">{qty} × QR stand</dt><dd className="font-semibold">{lkr(stands)}</dd></div>
          <div className="flex justify-between gap-4"><dt className="opacity-70">Parcel weight (est.)</dt><dd>{weightG >= 1000 ? `${(weightG / 1000).toFixed(2)} kg` : `${weightG} g`}</dd></div>
          <div className="flex justify-between gap-4">
            <dt className="opacity-70">Shipping{ship.kind === "rate" && ship.packets > 1 ? ` (${ship.packets} packets)` : ""}</dt>
            <dd className="text-right font-semibold">
              {!country && "Choose a country"}
              {ship.kind === "domestic" && "Confirmed by us"}
              {ship.kind === "rate" && lkr(ship.postage)}
              {ship.kind === "bulk" && "Custom quote"}
            </dd>
          </div>
          {ship.kind === "rate" && ship.registration > 0 && <div className="flex justify-between gap-4"><dt className="opacity-70">Registration</dt><dd className="font-semibold">{lkr(ship.registration)}</dd></div>}
        </dl>
        <div className="mt-5 flex items-end justify-between border-t border-white/20 pt-4">
          <span className="text-sm opacity-70">Estimated total</span>
          <span className="text-3xl font-extrabold">{ship.kind === "rate" ? lkr(stands + ship.total) : lkr(stands)}</span>
        </div>
        {ship.kind !== "rate" && country && <p className="mt-1 text-right text-xs opacity-70">{ship.kind === "domestic" ? "+ courier within Sri Lanka" : ship.kind === "bulk" ? `+ shipping (over ${MAX_PACKETS} packets)` : ""}</p>}
        <p className="mt-4 text-xs leading-relaxed opacity-70">Shipping is an estimate using Sri Lanka Post foreign air mail packet rates (effective 1 Aug 2022). We confirm the final price before you pay.</p>

        {state?.error && <p role="alert" className="mt-4 rounded-lg bg-red-500/20 px-3 py-2 text-sm font-medium">{state.error}</p>}
        <button className="btn btn-lg mt-5 w-full !border-transparent !bg-white !text-black" disabled={pending || !country}>{pending ? "Sending…" : "Send inquiry"}</button>
        <p className="mt-3 text-center text-xs opacity-70">No payment now. We reply by WhatsApp or email.</p>
      </aside>
    </form>
  );
}
