import { SectionCard } from "@/components/ui/section-card";
import { ProviderStatusBadge } from "@/components/ui/status-badge";
import { getProviderStatuses } from "@/lib/provider-data";

export default function SettingsPage() {
  const providers = getProviderStatuses();

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
      <SectionCard title="Broker, feed, and monitor app connections" eyebrow="Server-side credentials only">
        <div className="space-y-3">
          {providers.map((provider) => (
            <div key={provider.key} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="font-medium text-ink">{provider.label}</div>
                <ProviderStatusBadge status={provider.status} />
              </div>
              <p className="text-sm leading-6 text-ink/65">{provider.message}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Security" eyebrow="Authentication">
        <div className="space-y-3 text-sm leading-6 text-ink/70">
          <p>Secure session handling is configured through Auth.js and Prisma-backed users.</p>
          <p>Optional 2FA placeholder is intentionally visible here for future TOTP or authenticator app wiring.</p>
          <p>No provider API keys are exposed in the frontend.</p>
          <p>Alert delivery is in-app by default, with email and Telegram placeholders reserved for server-side integrations.</p>
          <p>Monitoring apps such as Moneyview and Tickertape stay in explicit unavailable/manual mode until a legal server-side integration is added.</p>
        </div>
      </SectionCard>
    </div>
  );
}