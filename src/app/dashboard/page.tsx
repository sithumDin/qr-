import type { Metadata } from "next";
import Link from "next/link";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { qrCodes, scans } from "@/db/schema";
import { requireUser } from "@/lib/auth";
import { logout } from "@/app/actions/auth";

export const metadata: Metadata = { title: "Dashboard", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

const TYPE_LABEL = { url: "URL", menu: "Menu", vcard: "vCard", links: "Links" } as const;

export default async function Page() {
  const user = await requireUser();
  const rows = await db
    .select({
      id: qrCodes.id,
      title: qrCodes.title,
      type: qrCodes.type,
      slug: qrCodes.slug,
      active: qrCodes.active,
      createdAt: qrCodes.createdAt,
      scans: sql<number>`(select count(*)::int from ${scans} where ${scans.qrId} = ${qrCodes.id})`,
    })
    .from(qrCodes)
    .where(eq(qrCodes.userId, user.id))
    .orderBy(desc(qrCodes.createdAt));
  const total = rows.reduce((n, r) => n + r.scans, 0);

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">Your QR codes</h1>
          <p className="text-sm text-muted">{user.name} · {rows.length} codes · {total} total scans</p>
        </div>
        <div className="flex gap-2">
          <Link href="/dashboard/new" className="btn btn-primary">+ New QR code</Link>
          <form action={logout}><button className="btn">Log out</button></form>
        </div>
      </div>

      {rows.length === 0 ? (
        <div className="card text-center">
          <p className="mb-4 text-muted">You haven&apos;t created any dynamic QR codes yet.</p>
          <Link href="/dashboard/new" className="btn btn-primary">Create your first QR code</Link>
        </div>
      ) : (
        <ul className="grid gap-3">
          {rows.map((r) => (
            <li key={r.id}>
              <Link href={`/dashboard/${r.id}`} className="card flex items-center justify-between gap-4 hover:border-brand">
                <span className="min-w-0">
                  <span className="block truncate font-semibold">{r.title}</span>
                  <span className="text-xs text-muted">{TYPE_LABEL[r.type]} · /r/{r.slug} · {r.createdAt.toLocaleDateString("en-GB")}</span>
                </span>
                <span className="flex shrink-0 items-center gap-3 text-sm">
                  {!r.active && <span className="rounded-full border border-border px-2 py-0.5 text-xs text-muted">Paused</span>}
                  <span className="font-semibold">{r.scans} <span className="font-normal text-muted">scans</span></span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
