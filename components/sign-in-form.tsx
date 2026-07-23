"use client";

import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";

export function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  return (
    <form
      className="space-y-4"
      onSubmit={(event) => {
        event.preventDefault();
        setMessage(null);
        startTransition(async () => {
          const result = await signIn("credentials", {
            email,
            password,
            redirect: false,
            callbackUrl: "/dashboard"
          });

          setMessage(result?.error ? "Sign in failed. Verify credentials and 2FA setup." : "Sign-in request submitted.");
        });
      }}
    >
      <label className="grid gap-2 text-sm text-ink/80">
        Email
        <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-ink outline-none" />
      </label>
      <label className="grid gap-2 text-sm text-ink/80">
        Password
        <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-ink outline-none" />
      </label>
      <button type="submit" disabled={isPending} className="rounded-2xl bg-accent px-4 py-3 text-sm font-semibold text-canvas">
        {isPending ? "Signing in..." : "Sign in"}
      </button>
      <p className="text-sm text-ink/65">Optional 2FA placeholder can be enabled after sign-in in Settings.</p>
      {message ? <p className="text-sm text-ink/70">{message}</p> : null}
    </form>
  );
}