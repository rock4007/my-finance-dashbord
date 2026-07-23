"use client";

import { useMemo, useState } from "react";

import { formatCurrency } from "@/lib/utils";
import { SectionCard } from "@/components/ui/section-card";

export function ExpensePlanner() {
  const [inputs, setInputs] = useState({
    monthlyIncome: 0,
    monthlyExpenses: 0,
    sipAmount: 0,
    emergencyFund: 0,
    goalFunding: 0
  });

  const output = useMemo(() => {
    const investableSurplus = Math.max(inputs.monthlyIncome - inputs.monthlyExpenses, 0);
    const nextMonthSip = inputs.sipAmount + 500;
    const emergencyCoverageMonths = inputs.monthlyExpenses > 0 ? inputs.emergencyFund / inputs.monthlyExpenses : 0;
    return {
      investableSurplus,
      nextMonthSip,
      emergencyCoverageMonths,
      goalFundingRatio: inputs.goalFunding > 0 ? (inputs.goalFunding / Math.max(inputs.goalFunding, 1)) * 100 : 0
    };
  }, [inputs]);

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
      <SectionCard title="Expense tracker" eyebrow="Manual planning input">
        <div className="grid gap-3 sm:grid-cols-2">
          <NumberInput label="Monthly income" value={inputs.monthlyIncome} onChange={(value) => setInputs((state) => ({ ...state, monthlyIncome: value }))} />
          <NumberInput label="Monthly expenses" value={inputs.monthlyExpenses} onChange={(value) => setInputs((state) => ({ ...state, monthlyExpenses: value }))} />
          <NumberInput label="Current SIP amount" value={inputs.sipAmount} onChange={(value) => setInputs((state) => ({ ...state, sipAmount: value }))} />
          <NumberInput label="Emergency fund balance" value={inputs.emergencyFund} onChange={(value) => setInputs((state) => ({ ...state, emergencyFund: value }))} />
          <NumberInput label="Goal funding this month" value={inputs.goalFunding} onChange={(value) => setInputs((state) => ({ ...state, goalFunding: value }))} />
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <Output label="Investable surplus" value={formatCurrency(output.investableSurplus)} />
          <Output label="Suggested SIP next month" value={formatCurrency(output.nextMonthSip)} />
          <Output label="Emergency coverage" value={`${output.emergencyCoverageMonths.toFixed(1)} months`} />
        </div>
      </SectionCard>

      <SectionCard title="Planner notes" eyebrow="Monthly discipline">
        <div className="space-y-3 text-sm leading-6 text-ink/70">
          <p>Step-up rule is set to ₹500 per month.</p>
          <p>Emergency fund progress is strongest when it reaches at least six months of expenses and the ₹3L target.</p>
          <p>Goal funding should remain separate from retirement and emergency buckets.</p>
        </div>
      </SectionCard>
    </div>
  );
}

function NumberInput({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="grid gap-2 text-sm text-ink/80">
      {label}
      <input type="number" value={value} onChange={(event) => onChange(Number(event.target.value))} className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-ink outline-none" />
    </label>
  );
}

function Output({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs uppercase tracking-[0.18em] text-ink/45">{label}</div>
      <div className="mt-2 text-lg font-semibold text-accent">{value}</div>
    </div>
  );
}