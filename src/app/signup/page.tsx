import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { signup } from "@/app/actions/auth";
import { safeNext } from "@/lib/validation";
import { GOOGLE_ENABLED } from "@/lib/env";

export const metadata: Metadata = { title: "Sign up free", robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string; error?: string }> }) {
  const { next, error } = await searchParams;
  return (
    <main className="mx-auto max-w-sm px-4 py-16">
      <h1 className="mb-6 text-3xl font-extrabold">Create your account</h1>
      <AuthForm action={signup} mode="signup" next={safeNext(next)} google={GOOGLE_ENABLED} error={error} />
    </main>
  );
}
