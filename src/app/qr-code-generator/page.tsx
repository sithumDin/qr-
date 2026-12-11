import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { tools } from "@/content/tools";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: "Free QR Code Generators for Every Need", description: "Choose a free QR code generator: URL, menu, vCard, WhatsApp, WiFi, PDF, Google review, social media and location.", path: "/qr-code-generator" });

export default function Page() {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "QR code generators", path: "/qr-code-generator" }]} />
      <h1 className="mt-4 text-3xl font-extrabold">Free QR Code Generators for Every Need</h1>
      <p className="mt-2 text-muted">Choose a free QR code generator: URL, menu, vCard, WhatsApp, WiFi, PDF, Google review, social media and location.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {tools.map((t) => (
          <li key={t.slug} className="card"><h2 className="font-bold"><Link href={`/qr-code-generator/${t.slug}`} className="hover:underline">{t.h1}</Link></h2><p className="mt-1 text-sm text-muted">{t.description}</p></li>
        ))}
      </ul>
    </main>
  );
}
