"use client";
import { useActionState } from "react";
import { resendVerification } from "@/app/actions/auth";

export function ResendButton() {
  const [state, action, pending] = useActionState(resendVerification, undefined);
  return (
    <form action={action} className="grid justify-items-center gap-3">
      <button className="btn" disabled={pending}>{pending ? "Sending…" : "Resend verification email"}</button>
      {state?.ok && <p role="status" className="text-sm text-accent">{state.ok}</p>}
      {state?.error && <p role="alert" className="text-sm text-danger">{state.error}</p>}
    </form>
  );
}
