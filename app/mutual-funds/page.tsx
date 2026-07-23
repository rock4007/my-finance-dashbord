import { SectionCard } from "@/components/ui/section-card";
import { ProviderStatusBadge } from "@/components/ui/status-badge";
import { DATA_UNAVAILABLE_MESSAGE } from "@/lib/constants";

const fundTypes = ["Equity funds", "ELSS", "Index funds", "Debt funds", "US/global funds"];
const metrics = ["NAV", "SIP amount", "Units", "Current value", "XIRR", "CAGR", "Expense ratio", "Benchmark comparison"];

export default function MutualFundsPage() {
  return (
    <div className="grid gap-4 xl:grid-cols-[360px_minmax(0,1fr)]">
      <SectionCard title="Fund categories" eyebrow="AMFI feed where possible">
        <div className="space-y-3">
          {fundTypes.map((fundType) => (
            <div key={fundType} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <div className="font-medium text-ink">{fundType}</div>
                <ProviderStatusBadge status="DATA_UNAVAILABLE" />
              </div>
              <p className="text-sm leading-6 text-ink/65">{DATA_UNAVAILABLE_MESSAGE}</p>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Tracked metrics" eyebrow="Per-fund factsheet">
        <div className="grid gap-3 md:grid-cols-2">
          {metrics.map((metric) => (
            <div key={metric} className="rounded-2xl border border-dashed border-white/15 p-4 text-sm text-ink/65">
              {metric}
            </div>
          ))}
        </div>
      </SectionCard>
    </div>
  );
}