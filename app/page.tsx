import Link from "next/link";

import { APP_NAME, COMPLIANCE_DISCLAIMER } from "@/lib/constants";

export default function HomePage() {
  return (
    <main className="rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-panel sm:p-8">
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold text-ink sm:text-3xl">{APP_NAME}</h1>
        <p className="max-w-3xl text-sm leading-6 text-ink/70 sm:text-base">
          Compliance-aware dashboard for long-term portfolio tracking and financial planning.
        </p>
        <p className="text-sm text-warn">{COMPLIANCE_DISCLAIMER}</p>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/dashboard" className="rounded-2xl bg-accent px-4 py-2.5 text-sm font-semibold text-canvas">
          Open Dashboard
        </Link>
        <Link href="/signin" className="rounded-2xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-ink">
          Sign in
        </Link>
      </div>
    </main>
  );
}