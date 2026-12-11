import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { and, desc, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { qrCodes, scans } from "@/db/schema";
import { requireUser } from "@/lib/auth";
import { QrForm } from "@/components/QrForm";
import { updateQr, toggleQr, deleteQr } from "@/app/actions/qr";
import { SITE_URL } from "@/lib/env";

export const metadata: Metadata = { title: "Edit QR code", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function Breakdown({ title, rows }: { title: string; rows: { k: string | null; n: number }[] }) {
  const max = Math.max(1, ...rows.map((r) => r.n));
  return (
    <div className="card">
      <h3 className="mb-3 text-sm font-semibold">{title}</h3>
      {rows.length === 0 ? <p className="text-sm text-muted">No data yet.</p> : (
        <ul className="grid gap-2 text-sm">
          {rows.map((r) => (
            <li key={r.k ?? "unknown"}>
              <div className="flex justify-between"><span>{r.k || "Unknown"}</span><span className="text-muted">{r.n}</span></div>
              <div className="h-1.5 rounded bg-border" role="presentation"><div className="h-full rounded bg-brand" style={{ width: `${(r.n / max) * 100}%` }} /></div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!UUID.test(id)) notFound();
  const user = await requireUser();
  const [qr] = await db.select().from(qrCodes).where(and(eq(qrCodes.id, id), eq(qrCodes.userId, user.id)));
  if (!qr) notFound();

  const since = new Date(Date.now() - 30 * 86_400_000);
  const group = async (col: typeof scans.country | typeof scans.device | typeof scans.os | typeof scans.referrer) =>
    db.select({ k: col, n: sql<number>`count(*)::int` }).from(scans).where(and(eq(scans.qrId, id), gte(scans.createdAt, since))).groupBy(col).orderBy(desc(sql`count(*)`)).limit(6);
  const [[tot], [recent], countries, devices, systems, referrers] = await Promise.all([
    db.select({ n: sql<number>`count(*)::int` }).from(scans).where(eq(scans.qrId, id)),
    db.select({ n: sql<number>`count(*)::int` }).from(scans).where(and(eq(scans.qrId, id), gte(scans.createdAt, since))),
    group(scans.country), group(scans.device), group(scans.os), group(scans.referrer),
  ]);

  const qrUrl = `${SITE_URL}/r/${qr.slug}`;
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <p className="mb-2 text-sm"><Link href="/dashboard" className="text-fg underline underline-offset-4">← Dashboard</Link></p>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-extrabold">{qr.title}</h1>
        <div className="flex gap-2">
          <form action={toggleQr.bind(null, id)}><button className="btn">{qr.active ? "Pause" : "Resume"}</button></form>
          <form action={deleteQr.bind(null, id)}><button className="btn btn-danger">Delete</button></form>
        </div>
      </div>
      {!qr.active && <p role="status" className="mb-4 rounded-lg border border-border bg-card p-3 text-sm">This QR code is paused. Scans show a “paused” message.</p>}

      <section aria-labelledby="stats" className="mb-10">
        <h2 id="stats" className="mb-3 text-lg font-bold">Scans</h2>
        <div className="mb-4 grid grid-cols-2 gap-3">
          <div className="card"><p className="text-sm text-muted">All time</p><p className="text-3xl font-extrabold">{tot.n}</p></div>
          <div className="card"><p className="text-sm text-muted">Last 30 days</p><p className="text-3xl font-extrabold">{recent.n}</p></div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Breakdown title="Countries (30d)" rows={countries} />
          <Breakdown title="Devices (30d)" rows={devices} />
          <Breakdown title="Operating systems (30d)" rows={systems} />
          <Breakdown title="Referrers (30d)" rows={referrers} />
        </div>
      </section>

      <section aria-labelledby="edit">
        <h2 id="edit" className="mb-3 text-lg font-bold">Edit</h2>
        <QrForm
          key={qr.updatedAt.toISOString()}
          action={updateQr.bind(null, id)}
          qrUrl={qrUrl}
          submitLabel="Save changes"
          initial={{ type: qr.type, title: qr.title, fgColor: qr.fgColor, bgColor: qr.bgColor, data: qr.data as Record<string, unknown> }}
        />
      </section>
    </main>
  );
}
