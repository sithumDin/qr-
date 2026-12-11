import Link from "next/link";
import { SITE_NAME } from "@/lib/env";
import { getSession } from "@/lib/session";

export async function Header() {
  const s = await getSession();
  return (
    <header className="border-b border-border">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="text-lg font-extrabold tracking-tight">{SITE_NAME}</Link>
        <nav aria-label="Main" className="flex items-center gap-4 text-sm font-medium">
          <Link href="/qr-code-generator/url" className="hidden hover:underline sm:inline">Generators</Link>
          <Link href="/guides" className="hidden hover:underline sm:inline">Guides</Link>
          <Link href="/sri-lanka" className="hidden hover:underline sm:inline">Sri Lanka</Link>
          {s ? (
            <Link href="/dashboard" className="btn btn-primary">Dashboard</Link>
          ) : (
            <>
              <Link href="/login" className="hover:underline">Log in</Link>
              <Link href="/signup" className="btn btn-primary">Sign up free</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
