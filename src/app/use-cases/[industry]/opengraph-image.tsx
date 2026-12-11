import { ogImage, ogSize } from "@/lib/og";
import { useCases } from "@/content/usecases";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "QR codes for business";
export function generateStaticParams() {
  return useCases.map((t) => ({ industry: t.slug }));
}
export default async function Image({ params }: { params: Promise<{ industry: string }> }) {
  const p = (await params).industry;
  const t = useCases.find((x) => x.slug === p);
  return ogImage(t?.h1 ?? "QR codes for business", "Free QR codes for your business");
}
