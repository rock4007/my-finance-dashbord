"use client";

import { useEffect, useMemo, useState } from "react";

import { AllocationChart } from "@/components/charts/allocation-chart";
import { SignalChart } from "@/components/charts/signal-chart";
import { SectionCard } from "@/components/ui/section-card";
import { SignalBadge, ProviderStatusBadge } from "@/components/ui/status-badge";
import { StatCard } from "@/components/ui/stat-card";
import { COMPLIANCE_DISCLAIMER } from "@/lib/constants";
import { evaluateRuleSignals } from "@/lib/finance/rules";
import type { ProviderHealth } from "@/lib/types";
import { formatCurrency } from "@/lib/utils";

const STORAGE_KEY = "finance-dashboard-edit-state-v1";

type DashboardState = {
  emergencyTarget: number;
  medicalTarget: number;
  retirementTarget: number;
  travelGoalAge: number;
  emergencyFund: number;
  medicalFund: number;
  monthlyExpenses: number;
  equityAllocation: number;
  goldAllocation: number;
  debtLiquidAllocation: number;
  singleStockAllocation: number;
  smallCapAllocation: number;
  debtLiquidMonths: number;
  marriageOnTrack: boolean;
  travelOnTrack: boolean;
  retirementOnTrack: boolean;
  section80cUsed: number;
  nps80ccd1bUsed: number;
};

const DEFAULT_DASHBOARD_STATE: DashboardState = {
  emergencyTarget: 300000,
  medicalTarget: 500000,
  retirementTarget: 50000000,
  travelGoalAge: 48,
  emergencyFund: 0,
  medicalFund: 0,
  monthlyExpenses: 0,
  equityAllocation: 0,
  goldAllocation: 0,
  debtLiquidAllocation: 0,
  singleStockAllocation: 0,
  smallCapAllocation: 0,
  debtLiquidMonths: 0,
  marriageOnTrack: false,
  travelOnTrack: false,
  retirementOnTrack: false,
  section80cUsed: 0,
  nps80ccd1bUsed: 0
};

export function EditableDashboard({ providers }: { providers: ProviderHealth[] }) {
  const [savedState, setSavedState] = useState<DashboardState>(DEFAULT_DASHBOARD_STATE);
  const [draftState, setDraftState] = useState<DashboardState>(DEFAULT_DASHBOARD_STATE);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const persistedState = window.localStorage.getItem(STORAGE_KEY);
    if (!persistedState) {
      return;
    }

    try {
      const parsed = JSON.parse(persistedState) as Partial<DashboardState>;
      const merged = { ...DEFAULT_DASHBOARD_STATE, ...parsed };
      setSavedState(merged);
      setDraftState(merged);
    } catch {
      setSavedState(DEFAULT_DASHBOARD_STATE);
      setDraftState(DEFAULT_DASHBOARD_STATE);
    }
  }, []);

  const activeState = isEditing ? draftState : savedState;

  const signals = useMemo(
    () =>
      evaluateRuleSignals({
        emergencyFund: activeState.emergencyFund,
        medicalFund: activeState.medicalFund,
        monthlyExpenses: activeState.monthlyExpenses,
        equityAllocation: activeState.equityAllocation,
        singleStockAllocation: activeState.singleStockAllocation,
        smallCapAllocation: activeState.smallCapAllocation,
        goldAllocation: activeState.goldAllocation,
        debtLiquidMonths: activeState.debtLiquidMonths,
        marriageOnTrack: activeState.marriageOnTrack,
        travelOnTrack: activeState.travelOnTrack,
        retirementOnTrack: activeState.retirementOnTrack,
        section80cUsed: activeState.section80cUsed,
        nps80ccd1bUsed: activeState.nps80ccd1bUsed
      }),
    [activeState]
  );

  const allocationData = useMemo(() => {
    const other = Math.max(
      100 - activeState.equityAllocation - activeState.goldAllocation - activeState.debtLiquidAllocation,
      0
    );
    return [
      { name: "Equity", value: activeState.equityAllocation },
      { name: "Gold", value: activeState.goldAllocation },
      { name: "Debt/Liquid", value: activeState.debtLiquidAllocation },
      { name: "Other", value: other }
    ].filter((item) => item.value > 0);
  }, [activeState]);

  function saveChanges() {
    setSavedState(draftState);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draftState));
    setIsEditing(false);
  }

  function cancelEdit() {
    setDraftState(savedState);
    setIsEditing(false);
  }

  function resetDashboard() {
    setSavedState(DEFAULT_DASHBOARD_STATE);
    setDraftState(DEFAULT_DASHBOARD_STATE);
    window.localStorage.removeItem(STORAGE_KEY);
    setIsEditing(false);
  }

  return (
    <div className="space-y-4">
      <SectionCard title="Dashboard controls" eyebrow="Edit system">
        <div className="grid gap-2 sm:flex sm:flex-wrap sm:gap-3">
          {!isEditing ? (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className="w-full rounded-2xl bg-accent px-4 py-2.5 text-sm font-semibold text-canvas sm:w-auto"
            >
              Edit dashboard
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={saveChanges}
                className="w-full rounded-2xl bg-accent px-4 py-2.5 text-sm font-semibold text-canvas sm:w-auto"
              >
                Save changes
              </button>
              <button
                type="button"
                onClick={cancelEdit}
                className="w-full rounded-2xl border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-semibold text-ink sm:w-auto"
              >
                Cancel
              </button>
            </>
          )}
          <button
            type="button"
            onClick={resetDashboard}
            className="w-full rounded-2xl border border-danger/40 bg-danger/10 px-4 py-2.5 text-sm font-semibold text-danger sm:w-auto"
          >
            Reset defaults
          </button>
        </div>
        <p className="mt-3 text-sm leading-6 text-ink/65">
          {COMPLIANCE_DISCLAIMER} Values are user-entered planning inputs and never auto-fabricated.
        </p>
      </SectionCard>

      {isEditing ? (
        <SectionCard title="Editable dashboard inputs" eyebrow="Saved to browser">
          <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            <NumberField label="Emergency target" value={draftState.emergencyTarget} onChange={(value) => setDraftState((state) => ({ ...state, emergencyTarget: value }))} />
            <NumberField label="Medical target" value={draftState.medicalTarget} onChange={(value) => setDraftState((state) => ({ ...state, medicalTarget: value }))} />
            <NumberField label="Retirement target" value={draftState.retirementTarget} onChange={(value) => setDraftState((state) => ({ ...state, retirementTarget: value }))} />
            <NumberField label="Travel goal age" value={draftState.travelGoalAge} onChange={(value) => setDraftState((state) => ({ ...state, travelGoalAge: value }))} />
            <NumberField label="Emergency fund now" value={draftState.emergencyFund} onChange={(value) => setDraftState((state) => ({ ...state, emergencyFund: value }))} />
            <NumberField label="Medical fund now" value={draftState.medicalFund} onChange={(value) => setDraftState((state) => ({ ...state, medicalFund: value }))} />
            <NumberField label="Monthly expenses" value={draftState.monthlyExpenses} onChange={(value) => setDraftState((state) => ({ ...state, monthlyExpenses: value }))} />
            <NumberField label="Debt/liquid months" value={draftState.debtLiquidMonths} onChange={(value) => setDraftState((state) => ({ ...state, debtLiquidMonths: value }))} />
            <NumberField label="Equity allocation %" value={draftState.equityAllocation} onChange={(value) => setDraftState((state) => ({ ...state, equityAllocation: value }))} />
            <NumberField label="Gold allocation %" value={draftState.goldAllocation} onChange={(value) => setDraftState((state) => ({ ...state, goldAllocation: value }))} />
            <NumberField label="Debt/liquid allocation %" value={draftState.debtLiquidAllocation} onChange={(value) => setDraftState((state) => ({ ...state, debtLiquidAllocation: value }))} />
            <NumberField label="Single stock %" value={draftState.singleStockAllocation} onChange={(value) => setDraftState((state) => ({ ...state, singleStockAllocation: value }))} />
            <NumberField label="Small-cap %" value={draftState.smallCapAllocation} onChange={(value) => setDraftState((state) => ({ ...state, smallCapAllocation: value }))} />
            <NumberField label="80C used" value={draftState.section80cUsed} onChange={(value) => setDraftState((state) => ({ ...state, section80cUsed: value }))} />
            <NumberField label="NPS 80CCD(1B) used" value={draftState.nps80ccd1bUsed} onChange={(value) => setDraftState((state) => ({ ...state, nps80ccd1bUsed: value }))} />
            <div className="grid gap-2 text-sm text-ink/80">
              <span>Goal progress status</span>
              <ToggleField
                label="Marriage on track"
                checked={draftState.marriageOnTrack}
                onChange={(checked) => setDraftState((state) => ({ ...state, marriageOnTrack: checked }))}
              />
              <ToggleField
                label="Travel on track"
                checked={draftState.travelOnTrack}
                onChange={(checked) => setDraftState((state) => ({ ...state, travelOnTrack: checked }))}
              />
              <ToggleField
                label="Retirement on track"
                checked={draftState.retirementOnTrack}
                onChange={(checked) => setDraftState((state) => ({ ...state, retirementOnTrack: checked }))}
              />
            </div>
          </div>
        </SectionCard>
      ) : null}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Emergency fund target" value={formatCurrency(activeState.emergencyTarget)} detail="Priority reserve before long-term capital allocation." />
        <StatCard title="Medical fund target" value={formatCurrency(activeState.medicalTarget)} detail="Dedicated medical reserve separate from emergency cash." />
        <StatCard title="Travel goal" value={`Age ${activeState.travelGoalAge}`} detail="Planner estimates required corpus and SIP from explicit assumptions." />
        <StatCard title="Retirement target" value={formatCurrency(activeState.retirementTarget)} detail="Nominal minimum target with conservative, base, and optimistic scenarios." />
      </section>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(280px,360px)]">
        <SectionCard title="Portfolio allocation" eyebrow="Manual entry or broker sync">
          <AllocationChart data={allocationData} />
        </SectionCard>
        <SectionCard title="Provider status" eyebrow="Server-side only credentials">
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
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(280px,360px)_minmax(0,1fr)]">
        <SectionCard title="Rule engine signals" eyebrow="Educational alerts only">
          <div className="space-y-3">
            {signals.slice(0, 8).map((signal) => (
              <div key={signal.title} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="font-medium text-ink">{signal.title}</div>
                  <SignalBadge signal={signal.severity} />
                </div>
                <p className="text-sm leading-6 text-ink/65">{signal.explanation}</p>
              </div>
            ))}
          </div>
        </SectionCard>
        <SectionCard title="Risk overview" eyebrow="Green / amber / red">
          <SignalChart signals={signals.slice(0, 8)} />
        </SectionCard>
      </div>
    </div>
  );
}

function NumberField({
  label,
  value,
  onChange
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
}) {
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

function ToggleField({
  label,
  checked,
  onChange
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-black/10 px-3 py-2">
      <span className="text-sm text-ink/75">{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4"
      />
    </label>
  );
}