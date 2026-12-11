import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { qrCodes } from "@/db/schema";
import type { VcardData } from "@/lib/validation";

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/[,;]/g, (m) => "\\" + m);

function buildVcf(d: VcardData) {
  const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${esc(d.name)}`, `N:${esc(d.name)};;;;`];
  if (d.company) lines.push(`ORG:${esc(d.company)}`);
  if (d.jobTitle) lines.push(`TITLE:${esc(d.jobTitle)}`);
  if (d.phone) lines.push(`TEL;TYPE=CELL:${d.phone.replace(/[^\d+]/g, "")}`);
  if (d.whatsapp) lines.push(`TEL;TYPE=WORK:${d.whatsapp.replace(/[^\d+]/g, "")}`);
  if (d.email) lines.push(`EMAIL:${d.email}`);
  if (d.website) lines.push(`URL:${d.website}`);
  if (d.address) lines.push(`ADR;TYPE=WORK:;;${esc(d.address)};;;;`);
  if (d.note) lines.push(`NOTE:${esc(d.note)}`);
  lines.push("END:VCARD");
  return lines.join("\r\n");
}

export async function GET(_: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  const [qr] = await db.select().from(qrCodes).where(and(eq(qrCodes.slug, slug), eq(qrCodes.type, "vcard"), eq(qrCodes.active, true)));
  if (!qr) return new Response("Not found", { status: 404 });
  const d = qr.data as VcardData;
  const file = d.name.replace(/[^\w-]+/g, "_").slice(0, 40) || "contact";
  return new Response(buildVcf(d), {
    headers: { "content-type": "text/vcard; charset=utf-8", "content-disposition": `attachment; filename="${file}.vcf"`, "x-robots-tag": "noindex" },
  });
}
