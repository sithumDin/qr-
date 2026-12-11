"use client";
import { useActionState } from "react";
import Link from "next/link";
import type { AuthState } from "@/app/actions/auth";

export function AuthForm({ action, mode, next }: { action: (s: AuthState, fd: FormData) => Promise<AuthState>; mode: "login" | "signup"; next: string }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const signup = mode === "signup";
  return (
    <form action={formAction} className="card grid gap-4">
      <input type="hidden" name="next" value={next} />
      {signup && (
        <div><label htmlFor="name" className="mb-1 block text-sm font-medium">Name</label><input id="name" name="name" autoComplete="name" required className="input" /></div>
      )}
      <div><label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label><input id="email" name="email" type="email" autoComplete="email" required className="input" /></div>
      <div><label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label><input id="password" name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} minLength={8} required className="input" /></div>
      {state?.error && <p role="alert" className="text-sm font-medium text-danger">{state.error}</p>}
      <button className="btn btn-primary" disabled={pending}>{pending ? "Please wait…" : signup ? "Create free account" : "Log in"}</button>
      <p className="text-center text-sm text-muted">
        {signup ? <>Already have an account? <Link href="/login" className="text-brand underline">Log in</Link></> : <>New here? <Link href="/signup" className="text-brand underline">Create a free account</Link></>}
      </p>
    </form>
  );
}
