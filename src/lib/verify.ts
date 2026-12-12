import { createHash, randomBytes } from "node:crypto";
import { and, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import { emailTokens, users } from "@/db/schema";
import { SITE_NAME, SITE_URL } from "./env";
import { sendMail } from "./mail";

const sha = (s: string) => createHash("sha256").update(s).digest("hex");
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function sendVerification(userId: string, email: string, name: string) {
  const token = randomBytes(32).toString("base64url");
  await db.delete(emailTokens).where(eq(emailTokens.userId, userId));
  await db.insert(emailTokens).values({ userId, tokenHash: sha(token), expiresAt: new Date(Date.now() + 24 * 3600_000) });
  const link = `${SITE_URL}/verify-email?token=${token}`;
  await sendMail(
    email,
    `Verify your email for ${SITE_NAME}`,
    `<p>Hi ${esc(name)},</p><p>Confirm your email to activate your ${esc(SITE_NAME)} account:</p><p><a href="${link}">Verify my email</a></p><p>This link expires in 24 hours. If you didn't sign up, ignore this email.</p>`,
    `Hi ${name},\n\nConfirm your email to activate your ${SITE_NAME} account:\n${link}\n\nThis link expires in 24 hours. If you didn't sign up, ignore this email.`,
  );
}

/** Consumes a token and marks the email verified. Returns the user id, or null if invalid/expired. */
export async function consumeToken(token: string) {
  const [row] = await db.select().from(emailTokens).where(and(eq(emailTokens.tokenHash, sha(token)), gt(emailTokens.expiresAt, new Date())));
  if (!row) return null;
  await db.update(users).set({ emailVerifiedAt: new Date() }).where(eq(users.id, row.userId));
  await db.delete(emailTokens).where(eq(emailTokens.userId, row.userId));
  return row.userId;
}
