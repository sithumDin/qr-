import Link from "next/link";
import { SITE_NAME } from "@/lib/env";
import { tools } from "@/content/tools";
import { useCases } from "@/content/usecases";
import { guides } from "@/content/guides";

export function Footer() {
  const col = "grid gap-1.5 text-sm text-muted";
  return (
    <footer className="mt-20 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-lg font-extrabold">{SITE_NAME}</p>
          <p className="mt-2 text-sm text-muted">Free QR code generator with dynamic QR codes, scan analytics, QR menus and vCards. 100% free, made for Sri Lanka and the world.</p>
        </div>
        <nav aria-label="QR code generators"><h2 className="mb-2 text-sm font-semibold">QR code generators</h2>
          <ul className={col}>{tools.map((t) => <li key={t.slug}><Link href={`/qr-code-generator/${t.slug}`} className="hover:underline">{t.name} QR code</Link></li>)}</ul></nav>
        <nav aria-label="Use cases"><h2 className="mb-2 text-sm font-semibold">Use cases</h2>
          <ul className={col}>
            {useCases.map((t) => <li key={t.slug}><Link href={`/use-cases/${t.slug}`} className="hover:underline">{t.name}</Link></li>)}
            <li><Link href="/sri-lanka" className="hover:underline">Sri Lanka</Link></li>
          </ul></nav>
        <nav aria-label="Guides"><h2 className="mb-2 text-sm font-semibold">Guides</h2>
          <ul className={col}>{guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`} className="hover:underline">{g.h1}</Link></li>)}</ul></nav>
      </div>
      <p className="border-t border-border py-4 text-center text-xs text-muted">© {new Date().getFullYear()} {SITE_NAME}. Free forever.</p>
    </footer>
  );
}
