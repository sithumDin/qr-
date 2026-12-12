"use client";
import { useActionState } from "react";
import Link from "next/link";
import type { AuthState } from "@/app/actions/auth";

const ERRORS: Record<string, string> = {
  google_failed: "Google sign-in failed. Please try again.",
  google_unverified: "Your Google email isn't verified, so we can't use it.",
  google_disabled: "Google sign-in isn't configured yet.",
};

export function AuthForm({ action, mode, next, google, error }: { action: (s: AuthState, fd: FormData) => Promise<AuthState>; mode: "login" | "signup"; next: string; google: boolean; error?: string }) {
  const [state, formAction, pending] = useActionState(action, undefined);
  const signup = mode === "signup";
  const msg = state?.error ?? (error ? ERRORS[error] : undefined);
  return (
    <div className="card grid gap-4 !p-7">
      {google && (
        <>
          <a href={`/api/auth/google?next=${encodeURIComponent(next)}`} className="btn btn-lg w-full">
            <svg aria-hidden width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"/><path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.4c-.5 2.9-2.2 5.3-4.6 6.9l7.4 5.7c4.3-4 6.9-9.9 6.9-17.1z"/><path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"/><path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.4-5.7c-2.1 1.4-4.9 2.3-8.5 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"/></svg>
            Continue with Google
          </a>
          <p className="flex items-center gap-3 text-xs text-muted"><span className="h-px flex-1 bg-border" />or with email<span className="h-px flex-1 bg-border" /></p>
        </>
      )}
      <form action={formAction} className="grid gap-4">
        <input type="hidden" name="next" value={next} />
        {signup && (
          <div><label htmlFor="name" className="mb-1 block text-sm font-medium">Name</label><input id="name" name="name" autoComplete="name" required className="input" /></div>
        )}
        <div><label htmlFor="email" className="mb-1 block text-sm font-medium">Email</label><input id="email" name="email" type="email" autoComplete="email" required className="input" /></div>
        <div><label htmlFor="password" className="mb-1 block text-sm font-medium">Password</label><input id="password" name="password" type="password" autoComplete={signup ? "new-password" : "current-password"} minLength={8} required className="input" /></div>
        {signup && (
          <label className="flex items-start gap-2 text-sm text-muted"><input type="checkbox" name="marketing" className="mt-1" />Send me product updates and tips (optional, unsubscribe any time).</label>
        )}
        {msg && <p role="alert" className="text-sm font-medium text-danger">{msg}</p>}
        <button className="btn btn-primary btn-lg" disabled={pending}>{pending ? "Please wait…" : signup ? "Create account" : "Log in"}</button>
        {signup && <p className="text-center text-xs text-muted">We&apos;ll email you a link to verify your address.</p>}
      </form>
      <p className="text-center text-sm text-muted">
        {signup ? <>Already have an account? <Link href="/login" className="text-fg underline underline-offset-4">Log in</Link></> : <>New here? <Link href="/signup" className="text-fg underline underline-offset-4">Create a free account</Link></>}
      </p>
    </div>
  );
}
