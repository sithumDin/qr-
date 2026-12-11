import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/env";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} – Free QR Code Generator`,
    short_name: SITE_NAME,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#4f46e5",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
