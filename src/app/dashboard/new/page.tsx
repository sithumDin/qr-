import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { QrForm } from "@/components/QrForm";
import { createQr } from "@/app/actions/qr";
import { SITE_URL } from "@/lib/env";

export const metadata: Metadata = { title: "New QR code", robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  await requireUser();
  const { type } = await searchParams;
  const defaultType = (["url", "menu", "vcard", "links"] as const).find((t) => t === type);
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <p className="mb-2 text-sm"><Link href="/dashboard" className="text-fg underline underline-offset-4">← Dashboard</Link></p>
      <h1 className="mb-6 text-2xl font-extrabold">New QR code</h1>
      <QrForm defaultType={defaultType} action={createQr} qrUrl={`${SITE_URL}/r/preview`} submitLabel="Create QR code" />
      <p className="mt-4 text-xs text-muted">The final short link is generated when you save. The preview above is a placeholder.</p>
    </main>
  );
}
