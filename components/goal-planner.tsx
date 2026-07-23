"use client";

import { useMemo, useState } from "react";

import { GOAL_TEMPLATES } from "@/lib/constants";
import { calculateRetirementScenarios, calculateTravelGoal } from "@/lib/finance/planning";
import { formatCurrency } from "@/lib/utils";
import { SectionCard } from "@/components/ui/section-card";

export function GoalPlanner() {
  const [travel, setTravel] = useState({
    currentAge: 30,
    currentCorpus: 0,
    travelYears: 10,
    baseAnnualCostToday: 400000,
    travelInflation: 0.09,
    expectedReturn: 0.1
  });
  const [retirement, setRetirement] = useState({
    currentAge: 30,
    retirementAge: 59,
    currentCorpus: 0,
    monthlyContribution: 0,
    targetCorpus: 50000000,
    inflationRate: 0.06
  });

  const travelProjection = useMemo(
    () =>
      calculateTravelGoal({
        ...travel,
        targetAge: 48
      }),
    [travel]
  );

  const retirementProjection = useMemo(() => calculateRetirementScenarios(retirement), [retirement]);

  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {GOAL_TEMPLATES.map((goal) => (
          <SectionCard key={goal.name} title={goal.name}>
            <div className="space-y-2 text-sm text-ink/70">
              <div className="text-2xl font-semibold text-accent">{goal.targetAmount ? formatCurrency(goal.targetAmount) : "Calculated from assumptions"}</div>
              <p>{goal.description}</p>
            </div>
          </SectionCard>
        ))}
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <SectionCard title="Travel at 48 planner" eyebrow="Separate from retirement">
          <div className="grid gap-3 sm:grid-cols-2">
            <NumberInput label="Current age" value={travel.currentAge} onChange={(value) => setTravel((state) => ({ ...state, currentAge: value }))} />
            <NumberInput label="Current travel corpus" value={travel.currentCorpus} onChange={(value) => setTravel((state) => ({ ...state, currentCorpus: value }))} />
            <NumberInput label="Travel years" value={travel.travelYears} onChange={(value) => setTravel((state) => ({ ...state, travelYears: value }))} />
            <NumberInput label="Base annual cost today" value={travel.baseAnnualCostToday} onChange={(value) => setTravel((state) => ({ ...state, baseAnnualCostToday: value }))} />
            <NumberInput label="Travel inflation %" value={travel.travelInflation * 100} onChange={(value) => setTravel((state) => ({ ...state, travelInflation: value / 100 }))} />
            <NumberInput label="Expected return %" value={travel.expectedReturn * 100} onChange={(value) => setTravel((state) => ({ ...state, expectedReturn: value / 100 }))} />
          </div>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <Output label="Years remaining" value={`${travelProjection.yearsRemaining} years`} />
            <Output label="Required corpus at 48" value={formatCurrency(travelProjection.corpusAtGoal)} />
            <Output label="Required monthly SIP" value={formatCurrency(travelProjection.monthlySip)} />
          </div>
        </SectionCard>

        <SectionCard title="Retirement at 59 planner" eyebrow="Nominal minimum target ₹5Cr">
          <div className="grid gap-3 sm:grid-cols-2">
            <NumberInput label="Current age" value={retirement.currentAge} onChange={(value) => setRetirement((state) => ({ ...state, currentAge: value }))} />
            <NumberInput label="Retirement age" value={retirement.retirementAge} onChange={(value) => setRetirement((state) => ({ ...state, retirementAge: value }))} />
            <NumberInput label="Current corpus" value={retirement.currentCorpus} onChange={(value) => setRetirement((state) => ({ ...state, currentCorpus: value }))} />
            <NumberInput label="Monthly SIP" value={retirement.monthlyContribution} onChange={(value) => setRetirement((state) => ({ ...state, monthlyContribution: value }))} />
            <NumberInput label="Target corpus" value={retirement.targetCorpus} onChange={(value) => setRetirement((state) => ({ ...state, targetCorpus: value }))} />
            <NumberInput label="Inflation %" value={retirement.inflationRate * 100} onChange={(value) => setRetirement((state) => ({ ...state, inflationRate: value / 100 }))} />
          </div>
          <div className="mt-5 rounded-2xl border border-white/10 bg-black/10 p-4">
            <div className="mb-3 text-sm text-ink/65">Inflation-adjusted value in today&apos;s rupees</div>
            <div className="text-2xl font-semibold text-accent">{formatCurrency(retirementProjection.inflationAdjustedTargetToday)}</div>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {retirementProjection.scenarios.map((scenario) => (
              <div key={scenario.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-ink/70">
                <div className="mb-2 text-xs uppercase tracking-[0.18em] text-ink/45">{scenario.label}</div>
                <div className="text-lg font-semibold text-ink">{formatCurrency(scenario.futureValue)}</div>
                <div className="mt-2">Gap: {formatCurrency(scenario.gap)}</div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}

function NumberInput({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  return (
    <label className="grid gap-2 text-sm text-ink/80">
      {label}
      <input
        type="number"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-ink outline-none"
      />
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