import Link from "next/link";
import { SITE_NAME } from "@/lib/env";
import { getSession } from "@/lib/session";
import { STAND_PATH } from "@/lib/business";

const NAV: [string, string][] = [
  ["/qr-code-generator", "QR code types"],
  ["/use-cases", "Use cases"],
  ["/guides", "Guides"],
  ["/sri-lanka", "Sri Lanka"],
  [STAND_PATH, "3D stands"],
];

export async function Header() {
  const s = await getSession();
  const link = "rounded-lg px-3 py-2 text-muted transition-colors hover:text-fg";
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight">
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-lg bg-brand text-xs text-brand-fg">▦</span>{SITE_NAME}
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 text-sm font-medium lg:flex">
          {NAV.map(([h, l]) => <Link key={h} href={h} className={link}>{l}</Link>)}
        </nav>
        <div className="flex items-center gap-2 text-sm font-medium">
          {s ? (
            <>
              <Link href="/dashboard/profile" className={`${link} hidden sm:inline`}>Profile</Link>
              <Link href="/dashboard" className="btn btn-primary">Dashboard</Link>
            </>
          ) : (
            <>
              <Link href="/login" className={`${link} hidden sm:inline`}>Log in</Link>
              <Link href="/signup" className="btn btn-primary">Get started</Link>
            </>
          )}
          <details className="group relative lg:hidden">
            <summary className="btn cursor-pointer !px-3 [&::after]:!hidden" aria-label="Open menu">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden><path d="M4 7h16M4 12h16M4 17h16" /></svg>
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-12 grid w-56 gap-1 rounded-2xl border border-border bg-bg p-2 shadow-2xl">
              {NAV.map(([h, l]) => <Link key={h} href={h} className="rounded-lg px-3 py-2.5 hover:bg-card">{l}</Link>)}
              {!s && <Link href="/login" className="rounded-lg px-3 py-2.5 hover:bg-card">Log in</Link>}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
