"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { and, eq } from "drizzle-orm";
import { nanoid } from "nanoid";
import { db } from "@/db";
import { qrCodes } from "@/db/schema";
import { getSession } from "@/lib/session";
import { dataSchemas, qrInput } from "@/lib/validation";

export type QrState = { error?: string } | undefined;

async function uid() {
  const s = await getSession();
  if (!s) redirect("/login");
  return s.userId;
}

function parse(fd: FormData) {
  const base = qrInput.safeParse(Object.fromEntries(fd));
  if (!base.success) return { error: base.error.issues[0]?.message ?? "Invalid input" } as const;
  let json: unknown;
  try {
    json = JSON.parse(base.data.payload);
  } catch {
    return { error: "Invalid content" } as const;
  }
  const data = dataSchemas[base.data.type].safeParse(json);
  if (!data.success) {
    const i = data.error.issues[0];
    return { error: `${i?.path.join(".") || "Content"}: ${i?.message ?? "invalid"}` } as const;
  }
  return { ok: { ...base.data, data: data.data } } as const;
}

export async function createQr(_: QrState, fd: FormData): Promise<QrState> {
  const userId = await uid();
  const r = parse(fd);
  if ("error" in r) return { error: r.error };
  const { type, title, fgColor, bgColor, data } = r.ok;
  let id = "";
  for (let i = 0; i < 5 && !id; i++) {
    try {
      const [row] = await db.insert(qrCodes).values({ slug: nanoid(7), userId, type, title, data, fgColor, bgColor }).returning({ id: qrCodes.id });
      id = row.id;
    } catch (e) {
      if (i === 4) throw e;
    }
  }
  revalidatePath("/dashboard");
  redirect(`/dashboard/${id}`);
}

export async function updateQr(id: string, _: QrState, fd: FormData): Promise<QrState> {
  const userId = await uid();
  const r = parse(fd);
  if ("error" in r) return { error: r.error };
  const { type, title, fgColor, bgColor, data } = r.ok;
  const res = await db
    .update(qrCodes)
    .set({ type, title, fgColor, bgColor, data, updatedAt: new Date() })
    .where(and(eq(qrCodes.id, id), eq(qrCodes.userId, userId)))
    .returning({ id: qrCodes.id });
  if (!res.length) return { error: "Not found" };
  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/${id}`);
  return undefined;
}

export async function toggleQr(id: string) {
  const userId = await uid();
  const [q] = await db.select({ active: qrCodes.active }).from(qrCodes).where(and(eq(qrCodes.id, id), eq(qrCodes.userId, userId)));
  if (!q) return;
  await db.update(qrCodes).set({ active: !q.active, updatedAt: new Date() }).where(and(eq(qrCodes.id, id), eq(qrCodes.userId, userId)));
  revalidatePath("/dashboard");
  revalidatePath(`/dashboard/${id}`);
}

export async function deleteQr(id: string) {
  const userId = await uid();
  await db.delete(qrCodes).where(and(eq(qrCodes.id, id), eq(qrCodes.userId, userId)));
  revalidatePath("/dashboard");
  redirect("/dashboard");
}
