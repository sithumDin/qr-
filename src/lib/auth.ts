import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getSession } from "./session";

/** Logged-in user, verified or not. */
export async function requireSessionUser() {
  const s = await getSession();
  if (!s) redirect("/login");
  const [u] = await db
    .select({ id: users.id, email: users.email, name: users.name, createdAt: users.createdAt, hasPassword: users.passwordHash, google: users.googleId, marketing: users.marketingOptIn, verified: users.emailVerifiedAt })
    .from(users)
    .where(eq(users.id, s.userId));
  if (!u) redirect("/login");
  return u;
}

/** Logged-in user with a verified email; otherwise sent to the verification page. */
export async function requireUser() {
  const u = await requireSessionUser();
  if (!u.verified) redirect("/verify-email");
  return u;
}
