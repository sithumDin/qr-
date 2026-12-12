"use client";
import { useEffect, useState } from "react";
import QRCode from "qrcode";

export function QrPreview({ value, fg, bg, filename = "qr-code", disabled = false }: { value: string; fg: string; bg: string; filename?: string; disabled?: boolean }) {
  const [src, setSrc] = useState("");
  const text = value || "https://example.com";

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(text, { width: 512, margin: 2, errorCorrectionLevel: "M", color: { dark: fg, light: bg } })
      .then((u) => !cancelled && setSrc(u))
      .catch(() => !cancelled && setSrc(""));
    return () => {
      cancelled = true;
    };
  }, [text, fg, bg]);

  async function downloadPng() {
    const url = await QRCode.toDataURL(text, { width: 1024, margin: 2, errorCorrectionLevel: "M", color: { dark: fg, light: bg } });
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.png`;
    a.click();
  }
  async function downloadSvg() {
    const svg = await QRCode.toString(text, { type: "svg", margin: 2, errorCorrectionLevel: "M", color: { dark: fg, light: bg } });
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="aspect-square w-64 overflow-hidden rounded-2xl border border-border shadow-sm" style={{ background: bg }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {src && <img src={src} width={256} height={256} alt={`QR code encoding ${text.slice(0, 60)}`} className={`h-full w-full ${disabled ? "opacity-30" : ""}`} />}
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={downloadPng} disabled={disabled} className="btn btn-primary disabled:opacity-50">Download PNG</button>
        <button type="button" onClick={downloadSvg} disabled={disabled} className="btn disabled:opacity-50">Download SVG</button>
      </div>
    </div>
  );
}
