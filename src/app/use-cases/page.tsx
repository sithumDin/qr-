import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { useCases } from "@/content/usecases";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "QR Codes for Every Industry", description: "See how restaurants, hotels, real estate, shops, events, tutors, tourism and salons use free QR codes.", path: "/use-cases" });

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Use cases", path: "/use-cases" }]} />
      <h1 className="mt-4 text-3xl font-extrabold">QR Codes for Every Industry</h1>
      <p className="mt-2 text-muted">See how restaurants, hotels, real estate, shops, events, tutors, tourism and salons use free QR codes.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {useCases.map((t) => (
          <li key={t.slug} className="card"><h2 className="font-bold"><Link href={`/use-cases/${t.slug}`} className="hover:underline">{t.h1}</Link></h2><p className="mt-1 text-sm text-muted">{t.description}</p></li>
        ))}
      </ul>
    </main>
  );
}
