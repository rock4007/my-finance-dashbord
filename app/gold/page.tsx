import { SectionCard } from "@/components/ui/section-card";
import { formatCurrency } from "@/lib/utils";

export default function GoldPage() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <SectionCard title="Gold ETF" eyebrow="Emergency backup">
        <div className="space-y-3 text-sm leading-6 text-ink/70">
          <div className="text-2xl font-semibold text-accent">Value not entered</div>
          <p>Gold ETF can be treated as an emergency backup, but only after cash and liquid reserves are considered.</p>
        </div>
      </SectionCard>
      <SectionCard title="Physical gold" eyebrow="Family reserve">
        <div className="space-y-3 text-sm leading-6 text-ink/70">
          <div className="text-2xl font-semibold text-accent">Grams not entered</div>
          <p>Physical gold is treated as family reserve, not first-line emergency liquidity.</p>
        </div>
      </SectionCard>
      <SectionCard title="SGB" eyebrow="Long-term allocation">
        <div className="space-y-3 text-sm leading-6 text-ink/70">
          <div className="text-2xl font-semibold text-accent">Interest and maturity pending</div>
          <p>SGB is long-term and not emergency-first. Record maturity year, coupon, and liquidity status manually.</p>
        </div>
      </SectionCard>
      <SectionCard title="Gold allocation guardrail" className="md:col-span-3">
        <p className="text-sm leading-6 text-ink/70">If gold exceeds 15% of the total portfolio, the rule engine raises a low-growth risk flag. Example reference cap: {formatCurrency(0)} is intentionally omitted until holdings are entered.</p>
      </SectionCard>
    </div>
  );
}