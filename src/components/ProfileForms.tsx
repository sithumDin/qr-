"use client";
import { useActionState } from "react";
import { changePassword, updateProfile } from "@/app/actions/auth";

function Msg({ s }: { s?: { error?: string; ok?: string } }) {
  if (s?.error) return <p role="alert" className="text-sm font-medium text-danger">{s.error}</p>;
  if (s?.ok) return <p role="status" className="text-sm font-medium text-accent">{s.ok}</p>;
  return null;
}

export function ProfileForm({ name, marketing }: { name: string; marketing: boolean }) {
  const [state, action, pending] = useActionState(updateProfile, undefined);
  return (
    <form action={action} className="grid gap-4">
      <div><label htmlFor="p-name" className="mb-1 block text-sm font-medium">Name</label><input id="p-name" name="name" defaultValue={name} required maxLength={100} className="input" /></div>
      <label className="flex items-start gap-2 text-sm text-muted"><input type="checkbox" name="marketing" defaultChecked={marketing} className="mt-1" />Send me product updates and tips.</label>
      <Msg s={state} />
      <button className="btn btn-primary w-fit" disabled={pending}>{pending ? "Saving…" : "Save profile"}</button>
    </form>
  );
}

export function PasswordForm({ hasPassword }: { hasPassword: boolean }) {
  const [state, action, pending] = useActionState(changePassword, undefined);
  return (
    <form action={action} className="grid gap-4">
      {hasPassword && <div><label htmlFor="cur" className="mb-1 block text-sm font-medium">Current password</label><input id="cur" name="currentPassword" type="password" autoComplete="current-password" required className="input" /></div>}
      <div><label htmlFor="new" className="mb-1 block text-sm font-medium">{hasPassword ? "New password" : "Set a password"}</label><input id="new" name="newPassword" type="password" autoComplete="new-password" minLength={8} required className="input" /></div>
      <Msg s={state} />
      <button className="btn w-fit" disabled={pending}>{pending ? "Saving…" : hasPassword ? "Change password" : "Set password"}</button>
    </form>
  );
}
