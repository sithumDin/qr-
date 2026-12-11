import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { tools, toolBySlug } from "@/content/tools";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ type: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => tools.map((t) => ({ type: t.slug }));

export async function generateMetadata({ params }: P) {
  const t = toolBySlug((await params).type);
  if (!t) return {};
  return pageMetadata({ title: t.title, description: t.description, path: `/qr-code-generator/${t.slug}` });
}

export default async function Page({ params }: P) {
  const t = toolBySlug((await params).type);
  if (!t) notFound();
  return <LandingPage page={t} path={`/qr-code-generator/${t.slug}`} parent={{ name: "QR code generators", path: "/qr-code-generator" }} />;
}
