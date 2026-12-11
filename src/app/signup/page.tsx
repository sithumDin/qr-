import type { Metadata } from "next";
import { AuthForm } from "@/components/AuthForm";
import { signup } from "@/app/actions/auth";
import { safeNext } from "@/lib/validation";

export const metadata: Metadata = { title: "Sign up free", robots: { index: false, follow: false } };

export default async function Page({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <main className="mx-auto max-w-sm px-4 py-12">
      <h1 className="mb-6 text-2xl font-extrabold">Sign up free</h1>
      <AuthForm action={signup} mode="signup" next={safeNext(next)} />
    </main>
  );
}
