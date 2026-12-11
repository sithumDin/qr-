import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { qrCodes, scans } from "@/db/schema";
import { requireUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";
import { ProfileForm, PasswordForm } from "@/components/ProfileForms";

export const metadata: Metadata = { title: "Profile", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function Page() {
  const u = await requireUser();
  const [[t], recent] = await Promise.all([
    db.select({
      total: sql<number>`count(*)::int`,
      active: sql<number>`count(*) filter (where ${qrCodes.active})::int`,
      scans: sql<number>`coalesce(sum((select count(*) from ${scans} where ${scans.qrId} = "qr_codes"."id")), 0)::int`,
    }).from(qrCodes).where(eq(qrCodes.userId, u.id)),
    db.select({ id: qrCodes.id, title: qrCodes.title, type: qrCodes.type, active: qrCodes.active, createdAt: qrCodes.createdAt }).from(qrCodes).where(eq(qrCodes.userId, u.id)).orderBy(desc(qrCodes.createdAt)).limit(5),
  ]);
  const initial = u.name.trim().charAt(0).toUpperCase() || "?";
  const methods = [u.hasPassword && "Email & password", u.google && "Google"].filter(Boolean).join(" + ");

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <p className="mb-2 text-sm"><Link href="/dashboard" className="text-fg underline underline-offset-4">← Dashboard</Link></p>
      <header className="mb-8 flex flex-wrap items-center gap-4">
        <span aria-hidden className="grid h-16 w-16 place-items-center rounded-2xl bg-brand text-2xl font-extrabold text-brand-fg">{initial}</span>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-2xl font-extrabold">{u.name}</h1>
          <p className="truncate text-sm text-muted">{u.email} <span className="badge badge-accent ml-1">Verified</span></p>
        </div>
        <form action={logout}><button className="btn">Log out</button></form>
      </header>

      <ul className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[["QR codes", t.total], ["Active", t.active], ["Paused", t.total - t.active], ["Total scans", t.scans]].map(([l, v]) => (
          <li key={l} className="card !p-4"><p className="text-xs text-muted">{l}</p><p className="text-2xl font-extrabold">{v}</p></li>
        ))}
      </ul>

      <div className="grid gap-5 md:grid-cols-2">
        <section className="card" aria-labelledby="acc"><h2 id="acc" className="mb-4 text-lg font-bold">Account</h2><ProfileForm name={u.name} marketing={u.marketing} />
          <dl className="mt-6 grid gap-1 border-t border-border pt-4 text-sm"><div className="flex justify-between"><dt className="text-muted">Member since</dt><dd>{u.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</dd></div><div className="flex justify-between"><dt className="text-muted">Sign-in</dt><dd>{methods}</dd></div></dl>
        </section>
        <section className="card" aria-labelledby="pw"><h2 id="pw" className="mb-4 text-lg font-bold">Password</h2><PasswordForm hasPassword={Boolean(u.hasPassword)} /></section>
      </div>

      <section className="mt-8" aria-labelledby="rec">
        <div className="mb-3 flex items-center justify-between"><h2 id="rec" className="text-lg font-bold">Recent QR codes</h2><Link href="/dashboard" className="text-sm font-semibold underline underline-offset-4">View all history</Link></div>
        {recent.length === 0 ? <p className="text-sm text-muted">No QR codes yet.</p> : (
          <ul className="grid gap-2">
            {recent.map((r) => (
              <li key={r.id}><Link href={`/dashboard/${r.id}`} className="card card-hover flex items-center justify-between !p-4"><span className="truncate font-medium">{r.title}</span><span className={`badge ${r.active ? "badge-accent" : ""}`}>{r.active ? "Active" : "Paused"}</span></Link></li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
