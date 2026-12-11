import { ogImage, ogSize } from "@/lib/og";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "Free QR Code Generator";
export default function Image() {
  return ogImage("Free QR Code Generator", "Static & dynamic QR codes with scan tracking");
}
