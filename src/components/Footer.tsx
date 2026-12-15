import Link from "next/link";
import { SITE_NAME } from "@/lib/env";
import { tools } from "@/content/tools";
import { useCases } from "@/content/usecases";
import { guides } from "@/content/guides";
import { BUSINESS, STAND_PATH } from "@/lib/business";

export function Footer() {
  const col = "grid gap-2 text-sm text-muted";
  const a = "transition-colors hover:text-fg";
  return (
    <footer className="mt-24 border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-1">
          <p className="text-lg font-extrabold">{SITE_NAME}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">100% free QR code generator. Static and dynamic QR codes that never expire. No subscription.</p>
          <p className="mt-4 text-sm text-muted"><strong className="text-fg">{BUSINESS.name}</strong><br />{BUSINESS.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`} className="mr-3 hover:text-fg">{p.label}</a>)}<br />{BUSINESS.address}</p>
        </div>
        <nav aria-label="Product"><h2 className="mb-3 text-sm font-semibold">Product</h2>
          <ul className={col}>
            <li><Link href="/qr-code-generator" className={a}>All generators</Link></li>
            <li><Link href={STAND_PATH} className={a}>3D printed QR stands</Link></li>
          </ul></nav>
        <nav aria-label="QR code generators"><h2 className="mb-3 text-sm font-semibold">Generators</h2>
          <ul className={col}>{tools.map((t) => <li key={t.slug}><Link href={`/qr-code-generator/${t.slug}`} className={a}>{t.name} QR code</Link></li>)}</ul></nav>
        <nav aria-label="Use cases"><h2 className="mb-3 text-sm font-semibold">Use cases</h2>
          <ul className={col}>{useCases.map((t) => <li key={t.slug}><Link href={`/use-cases/${t.slug}`} className={a}>{t.name}</Link></li>)}</ul></nav>
        <nav aria-label="Guides"><h2 className="mb-3 text-sm font-semibold">Guides</h2>
          <ul className={col}>{guides.map((g) => <li key={g.slug}><Link href={`/guides/${g.slug}`} className={a}>{g.h1}</Link></li>)}</ul></nav>
      </div>
      <p className="border-t border-border py-5 text-center text-xs text-muted">© {new Date().getFullYear()} {SITE_NAME}. Free forever. <Link href="/privacy" className="ml-2 underline underline-offset-4 hover:text-fg">Privacy policy</Link></p>
    </footer>
  );
}
