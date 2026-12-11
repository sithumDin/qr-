import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { qrCodes, scans } from "@/db/schema";
import { requireUser } from "@/lib/auth";
import { toggleQr } from "@/app/actions/qr";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const TYPE_LABEL = { url: "URL", menu: "Menu", vcard: "vCard", links: "Links" } as const;
const FILTERS = [["all", "All"], ["active", "Active"], ["paused", "Paused"]] as const;
const fmt = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const user = await requireUser();
  const { status = "all", q = "" } = await searchParams;
  const rows = await db
    .select({
      id: qrCodes.id,
      title: qrCodes.title,
      type: qrCodes.type,
      slug: qrCodes.slug,
      active: qrCodes.active,
      createdAt: qrCodes.createdAt,
      updatedAt: qrCodes.updatedAt,
      scans: sql<number>`(select count(*)::int from ${scans} where ${scans.qrId} = "qr_codes"."id")`,
      lastScan: sql<Date | null>`(select max(${scans.createdAt}) from ${scans} where ${scans.qrId} = "qr_codes"."id")`,
    })
    .from(qrCodes)
    .where(eq(qrCodes.userId, user.id))
    .orderBy(desc(qrCodes.createdAt));

  const counts = { all: rows.length, active: rows.filter((r) => r.active).length, paused: rows.filter((r) => !r.active).length };
  const total = rows.reduce((n, r) => n + r.scans, 0);
  const needle = q.trim().toLowerCase().slice(0, 100);
  const shown = rows.filter((r) => (status === "active" ? r.active : status === "paused" ? !r.active : true) && (!needle || r.title.toLowerCase().includes(needle)));

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Your QR codes</h1>
          <p className="text-sm text-muted">{counts.all} codes · {counts.active} active · {counts.paused} paused · {total} total scans</p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/profile" className="btn">Profile</Link>
          <Link href="/dashboard/new" className="btn btn-primary">+ New QR code</Link>
        </div>
      </div>

      {rows.length > 0 && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Filter by status" className="flex gap-1 rounded-xl border border-border p-1">
            {FILTERS.map(([k, label]) => (
              <Link key={k} href={`/dashboard?status=${k}${needle ? `&q=${encodeURIComponent(needle)}` : ""}`} aria-current={status === k || (k === "all" && !["active", "paused"].includes(status)) ? "page" : undefined}
                className={`rounded-lg px-3 py-1.5 text-sm font-medium ${(status === k || (k === "all" && !["active", "paused"].includes(status))) ? "bg-brand text-brand-fg" : "text-muted hover:text-fg"}`}>
                {label} <span className="opacity-70">{counts[k]}</span>
              </Link>
            ))}
          </nav>
          <form className="flex gap-2" role="search">
            <input type="hidden" name="status" value={status} />
            <input name="q" defaultValue={q} placeholder="Search by title" aria-label="Search QR codes" className="input !w-52 !py-2" />
            <button className="btn">Search</button>
          </form>
        </div>
      )}

      {rows.length === 0 ? (
        <div className="card text-center">
          <p className="mb-4 text-muted">You haven&apos;t created any dynamic QR codes yet.</p>
          <Link href="/dashboard/new" className="btn btn-primary">Create your first QR code</Link>
        </div>
      ) : shown.length === 0 ? (
        <p className="card text-center text-muted">No QR codes match this filter.</p>
      ) : (
        <ul className="grid gap-3">
          {shown.map((r) => (
            <li key={r.id} className="card card-hover flex flex-wrap items-center justify-between gap-3 !p-4">
              <Link href={`/dashboard/${r.id}`} className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className="truncate font-semibold">{r.title}</span>
                  <span className={`badge shrink-0 ${r.active ? "badge-accent" : ""}`}>{r.active ? "● Active" : "○ Paused"}</span>
                </span>
                <span className="mt-1 block text-xs text-muted">
                  {TYPE_LABEL[r.type]} · /r/{r.slug} · Created {fmt(r.createdAt)} · {r.lastScan ? `Last scan ${fmt(new Date(r.lastScan))}` : "Not scanned yet"}
                </span>
              </Link>
              <div className="flex shrink-0 items-center gap-3">
                <span className="text-sm font-semibold">{r.scans} <span className="font-normal text-muted">scans</span></span>
                <form action={toggleQr.bind(null, r.id)}><button className="btn !px-3 !py-1.5 text-sm">{r.active ? "Pause" : "Resume"}</button></form>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
