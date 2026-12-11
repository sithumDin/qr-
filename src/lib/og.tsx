import { ImageResponse } from "next/og";
import { SITE_NAME } from "./env";

export const ogSize = { width: 1200, height: 630 };

export function ogImage(title: string, subtitle: string) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "linear-gradient(135deg,#312e81,#4f46e5)", color: "white" }}>
        <div style={{ fontSize: 36, fontWeight: 800, display: "flex" }}>{SITE_NAME}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1, display: "flex" }}>{title}</div>
          <div style={{ fontSize: 32, marginTop: 24, opacity: 0.85, display: "flex" }}>{subtitle}</div>
        </div>
        <div style={{ fontSize: 28, display: "flex" }}>100% free · Dynamic QR codes · Scan analytics</div>
      </div>
    ),
    ogSize,
  );
}
