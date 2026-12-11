"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { createSession, destroySession } from "@/lib/session";
import { authSchema, signupSchema, safeNext } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";

export type AuthState = { error?: string } | undefined;

async function ip() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

export async function signup(_: AuthState, fd: FormData): Promise<AuthState> {
  if (!rateLimit(`signup:${await ip()}`, 5, 60 * 60_000)) return { error: "Too many attempts. Try again later." };
  const parsed = signupSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Invalid input" };
  const { email, name, password } = parsed.data;
  const [exists] = await db.select({ id: users.id }).from(users).where(eq(users.email, email));
  if (exists) return { error: "An account with this email already exists." };
  const passwordHash = await bcrypt.hash(password, 12);
  const [u] = await db.insert(users).values({ email, name, passwordHash }).returning({ id: users.id });
  await createSession(u.id);
  redirect(safeNext(fd.get("next")));
}

export async function login(_: AuthState, fd: FormData): Promise<AuthState> {
  const addr = await ip();
  if (!rateLimit(`login:${addr}`, 10, 15 * 60_000)) return { error: "Too many attempts. Try again later." };
  const parsed = authSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: "Invalid email or password." };
  const [u] = await db.select().from(users).where(eq(users.email, parsed.data.email));
  const ok = u ? await bcrypt.compare(parsed.data.password, u.passwordHash) : false;
  if (!u || !ok) return { error: "Invalid email or password." };
  await createSession(u.id);
  redirect(safeNext(fd.get("next")));
}

export async function logout() {
  await destroySession();
  redirect("/");
}
