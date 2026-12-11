import { UAParser } from "ua-parser-js";
import { db } from "@/db";
import { scans } from "@/db/schema";

const BOT = /bot|crawl|spider|slurp|preview|fetch|monitor|curl|wget|python|headless|lighthouse|facebookexternalhit|whatsapp|telegram|discord|slack/i;

export function isBot(ua: string | null) {
  return !ua || BOT.test(ua);
}

export async function logScan(qrId: string, req: Request) {
  const ua = req.headers.get("user-agent") || "";
  const r = new UAParser(ua).getResult();
  const t = r.device.type;
  const device = t === "mobile" ? "mobile" : t === "tablet" ? "tablet" : "desktop";
  let referrer: string | null = null;
  try {
    const ref = req.headers.get("referer");
    if (ref) referrer = new URL(ref).hostname.slice(0, 120);
  } catch {}
  const city = req.headers.get("x-vercel-ip-city");
  await db.insert(scans).values({
    qrId,
    country: req.headers.get("x-vercel-ip-country")?.slice(0, 2) || null,
    city: city ? decodeURIComponent(city).slice(0, 80) : null,
    device,
    os: r.os.name?.slice(0, 40) || null,
    referrer,
  });
}
