import { randomBytes } from "node:crypto";
import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { GOOGLE_ENABLED, SITE_URL } from "@/lib/env";
import { safeNext } from "@/lib/validation";

export async function GET(req: Request) {
  if (!GOOGLE_ENABLED) return NextResponse.redirect(new URL("/login?error=google_disabled", SITE_URL));
  const state = randomBytes(24).toString("base64url");
  const next = safeNext(new URL(req.url).searchParams.get("next"));
  (await cookies()).set("g_state", JSON.stringify({ state, next }), { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/api/auth/google", maxAge: 600 });
  const u = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  u.search = new URLSearchParams({
    client_id: process.env.GOOGLE_CLIENT_ID!,
    redirect_uri: `${SITE_URL}/api/auth/google/callback`,
    response_type: "code",
    scope: "openid email profile",
    state,
    prompt: "select_account",
  }).toString();
  return NextResponse.redirect(u);
}
