import { after, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { qrCodes } from "@/db/schema";
import { isBot, logScan } from "@/lib/scan";
import { rateLimit } from "@/lib/rate-limit";
import { SITE_NAME, SITE_URL } from "@/lib/env";

function page(title: string, msg: string, status: number) {
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${title}</title><style>body{font-family:system-ui,sans-serif;display:grid;place-items:center;min-height:100vh;margin:0;background:#f8fafc;color:#0f172a;text-align:center;padding:1rem}main{max-width:26rem}h1{font-size:1.5rem}p{color:#475569}a{color:#4f46e5}</style></head><body><main><h1>${title}</h1><p>${msg}</p><p><a href="/">Visit ${SITE_NAME}</a></p></main></body></html>`;
  return new Response(html, { status, headers: { "content-type": "text/html; charset=utf-8", "x-robots-tag": "noindex" } });
}

export async function GET(req: Request, ctx: { params: Promise<{ slug: string }> }) {
  const { slug } = await ctx.params;
  if (!/^[A-Za-z0-9_-]{4,16}$/.test(slug)) return page("QR code not found", "This QR code doesn't exist.", 404);
  const [qr] = await db.select().from(qrCodes).where(eq(qrCodes.slug, slug));
  if (!qr) return page("QR code not found", "This QR code doesn't exist.", 404);
  if (!qr.active) return page("This QR code is paused", "The owner has temporarily paused this QR code. Please check back later.", 200);

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!isBot(req.headers.get("user-agent")) && rateLimit(`scan:${ip}:${slug}`, 30, 60_000)) {
    after(async () => {
      try {
        await logScan(qr.id, req);
      } catch (e) {
        console.error("scan log failed", e);
      }
    });
  }

  if (qr.type === "url") {
    const url = (qr.data as { url?: string }).url;
    if (url && /^https?:\/\//i.test(url)) return NextResponse.redirect(url, 302);
  }
  return NextResponse.redirect(new URL(`/p/${slug}`, SITE_URL), 302);
}
