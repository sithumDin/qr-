import { ogImage, ogSize } from "@/lib/og";
import { guides } from "@/content/guides";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "QR code guide";
export function generateStaticParams() {
  return guides.map((t) => ({ slug: t.slug }));
}
export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const p = (await params).slug;
  const t = guides.find((x) => x.slug === p);
  return ogImage(t?.h1 ?? "QR code guide", "QR code guides & tutorials");
}
