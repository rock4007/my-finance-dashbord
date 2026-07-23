import Link from "next/link";

import { APP_NAME } from "@/lib/constants";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { DisclaimerBanner } from "@/components/ui/disclaimer-banner";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-canvas px-4 py-4 text-ink sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-[2rem] border border-white/10 bg-panel/80 p-5 shadow-panel backdrop-blur lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)]">
          <div className="mb-6 space-y-3">
            <Link href="/dashboard" className="block text-xl font-semibold leading-tight text-ink">
              {APP_NAME}
            </Link>
            <p className="text-sm leading-6 text-ink/65">
              Long-term investing dashboard for Indian users, with compliance-first reporting and manual verification prompts.
            </p>
          </div>
          <SidebarNav />
          <div className="mt-6 rounded-2xl border border-white/10 bg-black/10 p-4 text-sm text-ink/70">
            Optional 2FA placeholder is available in Settings. Broker keys remain server-side only.
          </div>
        </aside>
        <div className="space-y-4">
          <DisclaimerBanner />
          <main className="space-y-4">{children}</main>
        </div>
      </div>
    </div>
  );
}