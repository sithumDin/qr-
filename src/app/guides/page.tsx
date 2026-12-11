import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { guides } from "@/content/guides";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "QR Code Guides & Tutorials", description: "Practical guides on static vs dynamic QR codes, QR menus, print sizes, scan tracking and where to place QR codes.", path: "/guides" });

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Guides", path: "/guides" }]} />
      <h1 className="mt-4 text-3xl font-extrabold">QR Code Guides</h1>
      <ul className="mt-6 grid gap-4">
        {guides.map((g) => (
          <li key={g.slug} className="card"><h2 className="text-lg font-bold"><Link href={`/guides/${g.slug}`} className="hover:underline">{g.h1}</Link></h2><p className="mt-1 text-muted">{g.description}</p></li>
        ))}
      </ul>
    </main>
  );
}
