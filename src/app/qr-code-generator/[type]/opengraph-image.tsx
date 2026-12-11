import { ogImage, ogSize } from "@/lib/og";
import { tools } from "@/content/tools";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Free QR code generator";
export function generateStaticParams() {
  return tools.map((t) => ({ type: t.slug }));
}
export default async function Image({ params }: { params: Promise<{ type: string }> }) {
  const p = (await params).type;
  const t = tools.find((x) => x.slug === p);
  return ogImage(t?.h1 ?? "Free QR code generator", "Free · No signup · PNG & SVG");
}
