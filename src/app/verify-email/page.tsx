import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { requireSessionUser } from "@/lib/auth";
import { getSession } from "@/lib/session";
import { confirmEmail, logout } from "@/app/actions/auth";
import { ResendButton } from "@/components/ResendButton";

export const metadata: Metadata = { title: "Verify your email", robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ token?: string; status?: string }> }) {
  const { token, status } = await searchParams;

  // Link from the email: require a click (POST) so mail scanners that prefetch links can't consume the token.
  if (token) {
    return (
      <main className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="text-3xl font-extrabold">Confirm your email</h1>
        <p className="mt-3 text-muted">One more click to activate your account.</p>
        <form action={confirmEmail.bind(null, token)} className="mt-8"><button className="btn btn-primary btn-lg">Verify my email</button></form>
      </main>
    );
  }

  if (!(await getSession())) redirect("/login");
  const u = await requireSessionUser();
  if (u.verified) redirect("/dashboard");
  return (
    <main className="mx-auto max-w-md px-4 py-20 text-center">
      <h1 className="text-3xl font-extrabold">Check your inbox</h1>
      <p className="mt-3 text-muted">We sent a verification link to <strong className="text-fg">{u.email}</strong>. Click it to activate your account. The link expires in 24 hours.</p>
      {status === "invalid" && <p role="alert" className="mt-4 text-sm font-medium text-danger">That link is invalid or has expired. Request a new one below.</p>}
      <div className="mt-8"><ResendButton /></div>
      <form action={logout} className="mt-6"><button className="text-sm text-muted underline underline-offset-4">Use a different account</button></form>
    </main>
  );
}
