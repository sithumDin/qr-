import { notFound } from "next/navigation";
import { LandingPage } from "@/components/LandingPage";
import { useCases, useCaseBySlug } from "@/content/usecases";
import { pageMetadata } from "@/lib/seo";

type P = { params: Promise<{ industry: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => useCases.map((t) => ({ industry: t.slug }));

export async function generateMetadata({ params }: P) {
  const t = useCaseBySlug((await params).industry);
  if (!t) return {};
  return pageMetadata({ title: t.title, description: t.description, path: `/use-cases/${t.slug}` });
}

export default async function Page({ params }: P) {
  const t = useCaseBySlug((await params).industry);
  if (!t) notFound();
  return <LandingPage page={t} path={`/use-cases/${t.slug}`} parent={{ name: "Use cases", path: "/use-cases" }} />;
}
