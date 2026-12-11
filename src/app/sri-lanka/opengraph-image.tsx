import { ogImage, ogSize } from "@/lib/og";
export const size = ogSize;
export const contentType = "image/png";
export const alt = "QR Code Generator Sri Lanka";
export default function Image() {
  return ogImage("QR Code Generator Sri Lanka", "LKR menus · WhatsApp · Free dynamic QR");
}
