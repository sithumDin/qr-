import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { login } from "@/app/actions/auth";
import { safeNext } from "@/lib/validation";
import { GOOGLE_ENABLED } from "@/lib/env";

export const metadata: Metadata = { title: "Log in", robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return (
    <main className="mx-auto max-w-sm px-4 py-16">
      <h1 className="mb-6 text-3xl font-extrabold">Welcome back</h1>
      <AuthForm action={login} mode="login" next={safeNext(next)} google={GOOGLE_ENABLED} error={error} />
    </main>
  );
}
