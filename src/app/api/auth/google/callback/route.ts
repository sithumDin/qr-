import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { eq, or } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { GOOGLE_ENABLED, SITE_URL } from "@/lib/env";
import { createSession } from "@/lib/session";
import { safeNext } from "@/lib/validation";

const fail = (code: string) => NextResponse.redirect(new URL(`/login?error=${code}`, SITE_URL));

export async function GET(req: Request) {
  if (!GOOGLE_ENABLED) return fail("google_disabled");
  const url = new URL(req.url);
  const jar = await cookies();
  let saved: { state: string; next: string } | null = null;
  try {
    saved = JSON.parse(jar.get("g_state")?.value ?? "");
  } catch {}
  jar.delete({ name: "g_state", path: "/api/auth/google" });
  const code = url.searchParams.get("code");
  if (!saved || !code || url.searchParams.get("state") !== saved.state) return fail("google_failed");

  const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      code,
      client_id: process.env.GOOGLE_CLIENT_ID!,
      client_secret: process.env.GOOGLE_CLIENT_SECRET!,
      redirect_uri: `${SITE_URL}/api/auth/google/callback`,
      grant_type: "authorization_code",
    }),
  });
  if (!tokenRes.ok) return fail("google_failed");
  const { access_token } = (await tokenRes.json()) as { access_token?: string };
  if (!access_token) return fail("google_failed");
  const infoRes = await fetch("https://openidconnect.googleapis.com/v1/userinfo", { headers: { authorization: `Bearer ${access_token}` } });
  if (!infoRes.ok) return fail("google_failed");
  const info = (await infoRes.json()) as { sub?: string; email?: string; email_verified?: boolean; name?: string };
  if (!info.sub || !info.email || info.email_verified !== true) return fail("google_unverified");
  const email = info.email.toLowerCase();

  const [existing] = await db.select().from(users).where(or(eq(users.googleId, info.sub), eq(users.email, email)));
  let userId: string;
  if (existing) {
    userId = existing.id;
    // Google proved ownership of this email. If the account was created with a password but never verified,
    // drop that password so whoever registered it first can't keep access.
    await db
      .update(users)
      .set({ googleId: info.sub, emailVerifiedAt: existing.emailVerifiedAt ?? new Date(), ...(existing.emailVerifiedAt ? {} : { passwordHash: null }) })
      .where(eq(users.id, existing.id));
  } else {
    const [u] = await db.insert(users).values({ email, name: (info.name || email.split("@")[0]).slice(0, 100), googleId: info.sub, emailVerifiedAt: new Date() }).returning({ id: users.id });
    userId = u.id;
  }
  await createSession(userId);
  return NextResponse.redirect(new URL(safeNext(saved.next), SITE_URL));
}
