import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getSession } from "./session";

export async function requireUser() {
  const s = await getSession();
  if (!s) redirect("/login");
  const [u] = await db.select({ id: users.id, email: users.email, name: users.name }).from(users).where(eq(users.id, s.userId));
  if (!u) redirect("/login");
  return u;
}
