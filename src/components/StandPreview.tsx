"use client";
import { useMemo, useRef, useState } from "react";
import QRCode from "qrcode";

function lum(hex: string) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
export const normalizeLink = (s: string) => { const t = s.trim(); return t && !/^[a-z][a-z0-9+.-]*:/i.test(t) && /\./.test(t) ? `https://${t}` : t; };

/** Live preview of the printed stand with a real, scannable QR for the customer's link. */
export function StandPreview({ link, caption, business, body }: { link: string; caption: string; business: string; body: string }) {
  const value = normalizeLink(link);
  const placeholder = !value;
  const qr = useMemo(() => {
    try {
      const q = QRCode.create(value || "https://your-link.example", { errorCorrectionLevel: "M" });
      const n = q.modules.size; let d = "";
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.modules.get(y, x)) d += `M${x + 2} ${y + 2}h1v1h-1z`;
      return { n: n + 4, d };
    } catch { return null; }
  }, [value]);
  const light = lum(body) > 0.4;
  const ink = light ? "#0a0a0a" : "#ffffff";
  const side = light ? "#d6d3d1" : "rgba(0,0,0,.45)";
  const box = useRef<HTMLDivElement>(null);
  const [t, setT] = useState({ x: -6, y: 10 });
  const move = (e: React.PointerEvent) => { const r = box.current!.getBoundingClientRect(); setT({ x: -((e.clientY - r.top) / r.height - 0.5) * 14, y: ((e.clientX - r.left) / r.width - 0.5) * 28 }); };

  return (
    <figure ref={box} onPointerMove={move} onPointerLeave={() => setT({ x: -6, y: 10 })} className="relative grid min-h-[22rem] place-items-center overflow-hidden rounded-[1.5rem] border border-border" style={{ background: "linear-gradient(180deg,#f4efe7 0%,#e9e1d3 48%,#c79a68 48.2%,#a87b4c 100%)" }}>
      <span aria-hidden className="absolute left-6 top-8 h-16 w-16 rounded-full bg-amber-200/70 blur-xl" /><span aria-hidden className="absolute right-10 top-12 h-10 w-10 rounded-full bg-amber-100/80 blur-lg" />
      <div className="relative mt-10" style={{ perspective: 900 }}>
        <div className="relative transition-transform duration-150" style={{ transform: `rotateX(${t.x}deg) rotateY(${t.y}deg)`, transformStyle: "preserve-3d" }} role="img" aria-label={`Preview of your QR stand reading ${caption || "SCAN ME"}`}>
          <span aria-hidden className="absolute -right-5 top-3 bottom-0 w-7 rounded-r-2xl" style={{ background: side, transform: "skewY(-8deg)" }} />
          <div className="relative w-52 rounded-[1.5rem] p-4 pb-5 text-center shadow-[0_24px_40px_-14px_rgba(0,0,0,.55)]" style={{ background: body, color: ink }}>
            {business && <p className="mb-2 truncate text-[10px] font-bold uppercase tracking-[.22em] opacity-80">{business}</p>}
            <div className={`rounded-xl bg-white p-2 shadow-[inset_0_0_0_2px_rgba(0,0,0,.08)] transition-opacity ${placeholder ? "opacity-60" : ""}`}>
              {qr && <svg viewBox={`0 0 ${qr.n} ${qr.n}`} className="block w-full" shapeRendering="crispEdges" role="img" aria-label="QR code for your link"><path d={qr.d} fill="#0a0a0a" style={{ filter: "drop-shadow(.35px .35px 0 rgba(0,0,0,.35))" }} /></svg>}
            </div>
            <p className="mt-3 truncate text-lg font-extrabold uppercase tracking-[.12em]">{caption || "SCAN ME"}</p>
          </div>
        </div>
        <span aria-hidden className="mx-auto mt-1 block h-3 w-44 rounded-[50%] bg-black/30 blur-md" />
      </div>
      <figcaption className="absolute inset-x-3 bottom-3 rounded-xl bg-black/65 px-3 py-1.5 text-center text-[11px] font-medium text-white backdrop-blur">
        {placeholder ? "Type your link to see your own QR code" : "Live preview · scannable with your phone"} · final look confirmed by our team
      </figcaption>
    </figure>
  );
}
