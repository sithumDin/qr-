"use server";
import { headers } from "next/headers";
import { customAlphabet } from "nanoid";
import { z } from "zod";
import { db } from "@/db";
import { inquiries } from "@/db/schema";
import { COUNTRIES } from "@/content/postage";
import { BUSINESS } from "@/lib/business";
import { quoteShipping } from "@/lib/postage";
import { rateLimit } from "@/lib/rate-limit";
import { sendMail } from "@/lib/mail";
import { SITE_NAME } from "@/lib/env";

export type InquiryState = { error?: string; ok?: { ref: string; total: string; emailed: boolean } } | undefined;

const names = ["Sri Lanka", ...COUNTRIES.map((c) => c.name)];
const refId = customAlphabet("ABCDEFGHJKLMNPQRSTUVWXYZ23456789", 6);
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const lkr = (n: number) => `LKR ${n.toLocaleString("en-US")}`;

const schema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100),
  email: z.string().trim().toLowerCase().email("Please enter a valid email").max(200),
  phone: z.string().trim().regex(/^\+?[\d\s()-]{7,20}$/, "Please enter a valid phone / WhatsApp number"),
  country: z.string().refine((c) => names.includes(c), "Please choose a country"),
  address: z.string().trim().min(5, "Please enter your delivery address").max(300),
  link: z.string().trim().max(2048).default(""),
  template: z.string().trim().max(30).default(""),
  caption: z.string().trim().max(20).default("SCAN ME"),
  businessName: z.string().trim().max(40).default(""),
  bodyColor: z.enum(["Black", "Graphite", "White", "Navy", "Forest"]).default("Black"),
  message: z.string().trim().max(1000).default(""),
  quantity: z.coerce.number().int().min(1, "Minimum 1 stand").max(1000),
  registered: z.string().optional(),
  consent: z.literal("on", { message: "Please confirm we can contact you about this inquiry" }),
  website: z.string().max(0), // honeypot
});

export async function sendInquiry(_: InquiryState, fd: FormData): Promise<InquiryState> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (!rateLimit(`inquiry:${ip}`, 5, 60 * 60_000)) return { error: "Too many inquiries from this connection. Please try again later or WhatsApp us." };
  const p = schema.safeParse(Object.fromEntries(fd));
  if (!p.success) return { error: p.error.issues[0]?.message ?? "Please check the form" };
  const d = p.data;

  // Recompute the quote on the server; never trust client prices.
  const weightG = d.quantity * BUSINESS.standWeightG + BUSINESS.packagingG;
  const ship = quoteShipping(d.country, weightG, d.registered === "on");
  const stands = d.quantity * BUSINESS.standPriceLkr;
  const shipText =
    ship.kind === "rate" ? `${lkr(ship.total)} (Air Mail U-Packet, group ${ship.group}, ${ship.packets} packet${ship.packets > 1 ? "s" : ""}${ship.registration ? ", registered" : ""})`
    : ship.kind === "domestic" ? "Courier within Sri Lanka: to be confirmed by our team"
    : "Bulk shipping: to be quoted by our team";
  const total = ship.kind === "rate" ? stands + ship.total : stands;
  const totalText = ship.kind === "rate" ? lkr(total) : `${lkr(stands)} + shipping to be confirmed`;
  const design = { template: d.template, caption: d.caption || "SCAN ME", businessName: d.businessName, bodyColor: d.bodyColor };
  const quote = { design, weightG, standPrice: BUSINESS.standPriceLkr, stands, shipping: ship, total: ship.kind === "rate" ? total : null, rateChart: "Sri Lanka Post foreign postage rates, effective 1 Aug 2022" };

  const ref = `C3D-${refId()}`;
  try {
    await db.insert(inquiries).values({ ref, name: d.name, email: d.email, phone: d.phone, country: d.country, address: d.address, link: d.link, message: d.message, quantity: d.quantity, quote });
  } catch (e) {
    console.error("inquiry save failed", e);
    return { error: "Sorry, we couldn't save your inquiry. Please WhatsApp us instead." };
  }

  const lines: [string, string][] = [
    ["Reference", ref], ["Name", d.name], ["Email", d.email], ["Phone / WhatsApp", d.phone], ["Country", d.country], ["Address", d.address],
    ["QR link", d.link || "(not given)"], ["Design", `Template "${d.template || "Scan me"}", text "${d.caption || "SCAN ME"}", business "${d.businessName || "-"}", ${d.bodyColor} stand`], ["Quantity", `${d.quantity} × ${lkr(BUSINESS.standPriceLkr)} = ${lkr(stands)}`],
    ["Est. parcel weight", `${weightG} g`], ["Shipping estimate", shipText], ["Estimated total", totalText], ["Message", d.message || "(none)"],
  ];
  const text = lines.map(([k, v]) => `${k}: ${v}`).join("\n");
  const html = `<table cellpadding="6" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${lines.map(([k, v]) => `<tr><td style="color:#666;vertical-align:top"><b>${esc(k)}</b></td><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`;

  let emailed = false;
  const to = process.env.INQUIRY_TO_EMAIL;
  try {
    if (to) {
      await sendMail(to, `New stand inquiry ${ref} (${d.country}, ${d.quantity} stand${d.quantity > 1 ? "s" : ""})`, html, text);
      emailed = true;
    } else console.warn(`INQUIRY_TO_EMAIL is not set. Inquiry ${ref} was saved to the database only.`);
    await sendMail(d.email, `We received your inquiry ${ref}: ${BUSINESS.name}`,
      `<p>Hi ${esc(d.name)},</p><p>Thanks for your inquiry. We'll contact you on WhatsApp or email soon to confirm the final price and delivery.</p>${html}<p style="color:#666;font-size:12px">Shipping is an estimate based on Sri Lanka Post foreign postage rates (effective 1 Aug 2022). ${esc(SITE_NAME)} / ${esc(BUSINESS.name)}</p>`,
      `Hi ${d.name},\n\nThanks for your inquiry. We'll contact you on WhatsApp or email soon to confirm the final price and delivery.\n\n${text}\n\nShipping is an estimate based on Sri Lanka Post foreign postage rates (effective 1 Aug 2022).`);
  } catch (e) {
    console.error("inquiry email failed", e);
  }
  return { ok: { ref, total: totalText, emailed } };
}
