import { SectionCard } from "@/components/ui/section-card";
import { ProviderStatusBadge } from "@/components/ui/status-badge";

const rows = [
  ["Indian stocks", "Manual / broker sync", "AUTH_REQUIRED"],
  ["Mutual funds", "AMFI + manual units", "DATA_UNAVAILABLE"],
  ["Debt mutual funds", "AMFI + manual units", "DATA_UNAVAILABLE"],
  ["Gold ETF", "Broker/manual", "AUTH_REQUIRED"],
  ["Physical gold", "Manual grams", "MANUAL"],
  ["SGB", "Manual holding", "MANUAL"],
  ["US/global funds", "Manual or broker", "DATA_UNAVAILABLE"],
  ["Emergency/medical funds", "Manual balances", "MANUAL"]
] as const;

export default function PortfolioPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
      <SectionCard title="Portfolio assets" eyebrow="No fabricated balances">
        <div className="overflow-hidden rounded-2xl border border-white/10">
          <table className="min-w-full divide-y divide-white/10 text-sm">
            <thead className="bg-white/5 text-left text-ink/55">
              <tr>
                <th className="px-4 py-3 font-medium">Asset bucket</th>
                <th className="px-4 py-3 font-medium">Tracking mode</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {rows.map((row) => (
                <tr key={row[0]}>
                  <td className="px-4 py-4 text-ink">{row[0]}</td>
                  <td className="px-4 py-4 text-ink/70">{row[1]}</td>
                  <td className="px-4 py-4"><ProviderStatusBadge status={row[2]} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionCard>

      <SectionCard title="Manual entry fallback" eyebrow="Required when sync fails">
        <div className="space-y-3 text-sm leading-6 text-ink/70">
          <p>Broker failures must not crash the app. Portfolio capture stays available through manual entry paths.</p>
          <p>Use manual quantity, units, invested value, and verified current value when live sync is unavailable.</p>
          <p>Every asset and transaction change is designed to be auditable through the audit log layer.</p>
        </div>
      </SectionCard>
    </div>
  );
}