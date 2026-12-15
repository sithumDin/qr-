import { z } from "zod";

export const httpUrl = z
  .string()
  .trim()
  .max(2048)
  .refine((v) => {
    try {
      const u = new URL(v);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  }, "Must be a valid http(s) URL");
const optUrl = z.union([httpUrl, z.literal("")]).default("");
const opt = (n: number) => z.string().trim().max(n).default("");

export const colorSchema = z.string().regex(/^#[0-9a-fA-F]{6}$/, "Invalid colour");

export const urlData = z.object({ url: httpUrl });
export const menuData = z.object({
  name: z.string().trim().min(1).max(120),
  description: opt(500),
  currency: z.string().trim().min(1).max(8).default("USD"),
  pdfUrl: optUrl,
  sections: z
    .array(
      z.object({
        name: z.string().trim().min(1).max(80),
        items: z
          .array(z.object({ name: z.string().trim().min(1).max(120), description: opt(300), price: opt(20) }))
          .max(100),
      }),
    )
    .max(30),
});
export const vcardData = z.object({
  name: z.string().trim().min(1).max(120),
  company: opt(120),
  jobTitle: opt(120),
  phone: opt(30),
  whatsapp: opt(30),
  email: z.union([z.string().trim().email().max(200), z.literal("")]).default(""),
  website: optUrl,
  address: opt(250),
  note: opt(500),
});
export const linksData = z.object({
  name: z.string().trim().min(1).max(120),
  bio: opt(300),
  avatarUrl: optUrl,
  links: z.array(z.object({ label: z.string().trim().min(1).max(80), url: httpUrl })).max(30),
});

export type UrlData = z.infer<typeof urlData>;
export type MenuData = z.infer<typeof menuData>;
export type VcardData = z.infer<typeof vcardData>;
export type LinksData = z.infer<typeof linksData>;

export const QR_TYPES = ["url", "menu", "vcard", "links"] as const;
export type QrType = (typeof QR_TYPES)[number];

export const dataSchemas = { url: urlData, menu: menuData, vcard: vcardData, links: linksData } as const;

export const qrInput = z.object({
  type: z.enum(QR_TYPES),
  title: z.string().trim().min(1, "Title is required").max(100),
  fgColor: colorSchema,
  bgColor: colorSchema,
  payload: z.string().max(100_000),
});

export const authSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(200),
  password: z.string().min(8, "Password must be at least 8 characters").max(200),
});
export const signupSchema = authSchema.extend({ name: z.string().trim().min(1, "Name is required").max(100) });

export function safeNext(next: unknown): string {
  if (typeof next !== "string") return "/dashboard";
  if (!next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return "/dashboard";
  return next;
}
