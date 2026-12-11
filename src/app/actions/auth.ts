"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { createSession, destroySession } from "@/lib/session";
import { authSchema, signupSchema, safeNext } from "@/lib/validation";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { rateLimit } from "@/lib/rate-limit";
import { requireSessionUser, requireUser } from "@/lib/auth";
import { consumeToken, sendVerification } from "@/lib/verify";

export type AuthState = { error?: string; ok?: string } | undefined;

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
  if (exists) return { error: "An account with this email already exists. Try logging in." };
  const passwordHash = await bcrypt.hash(password, 12);
  const [u] = await db.insert(users).values({ email, name, passwordHash, marketingOptIn: fd.get("marketing") === "on" }).returning({ id: users.id });
  try {
    await sendVerification(u.id, email, name);
  } catch (e) {
    console.error("verification email failed", e);
  }
  await createSession(u.id);
  redirect("/verify-email");
}

export async function login(_: AuthState, fd: FormData): Promise<AuthState> {
  const addr = await ip();
  if (!rateLimit(`login:${addr}`, 10, 15 * 60_000)) return { error: "Too many attempts. Try again later." };
  const parsed = authSchema.safeParse(Object.fromEntries(fd));
  if (!parsed.success) return { error: "Invalid email or password." };
  const [u] = await db.select().from(users).where(eq(users.email, parsed.data.email));
  if (u && !u.passwordHash) return { error: "This account uses Google sign-in. Click “Continue with Google”." };
  const ok = u?.passwordHash ? await bcrypt.compare(parsed.data.password, u.passwordHash) : false;
  if (!u || !ok) return { error: "Invalid email or password." };
  await createSession(u.id);
  redirect(u.emailVerifiedAt ? safeNext(fd.get("next")) : "/verify-email");
}

export async function resendVerification(_: AuthState): Promise<AuthState> {
  const u = await requireSessionUser();
  if (u.verified) redirect("/dashboard");
  if (!rateLimit(`resend:${u.id}`, 3, 60 * 60_000)) return { error: "Too many requests. Try again in an hour." };
  try {
    await sendVerification(u.id, u.email, u.name);
  } catch (e) {
    console.error("verification email failed", e);
    return { error: "Could not send the email. Please try again later." };
  }
  return { ok: "Verification email sent. Check your inbox (and spam folder)." };
}

export async function confirmEmail(token: string) {
  const userId = await consumeToken(token);
  if (!userId) redirect("/verify-email?status=invalid");
  await createSession(userId);
  redirect("/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/");
}

export async function updateProfile(_: AuthState, fd: FormData): Promise<AuthState> {
  const u = await requireUser();
  const name = z.string().trim().min(1, "Name is required").max(100).safeParse(fd.get("name"));
  if (!name.success) return { error: name.error.issues[0]?.message ?? "Invalid name" };
  await db.update(users).set({ name: name.data, marketingOptIn: fd.get("marketing") === "on" }).where(eq(users.id, u.id));
  revalidatePath("/dashboard", "layout");
  return { ok: "Profile saved." };
}

export async function changePassword(_: AuthState, fd: FormData): Promise<AuthState> {
  const u = await requireUser();
  if (!rateLimit(`pw:${u.id}`, 5, 15 * 60_000)) return { error: "Too many attempts. Try again later." };
  const next = z.string().min(8, "New password must be at least 8 characters").max(200).safeParse(fd.get("newPassword"));
  if (!next.success) return { error: next.error.issues[0]?.message ?? "Invalid password" };
  const [row] = await db.select({ hash: users.passwordHash }).from(users).where(eq(users.id, u.id));
  if (row?.hash) {
    const ok = await bcrypt.compare(String(fd.get("currentPassword") ?? ""), row.hash);
    if (!ok) return { error: "Current password is incorrect." };
  }
  await db.update(users).set({ passwordHash: await bcrypt.hash(next.data, 12) }).where(eq(users.id, u.id));
  return { ok: row?.hash ? "Password changed." : "Password set. You can now log in with email and password too." };
}
