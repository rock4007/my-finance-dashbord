"use client";

import { useMemo, useState } from "react";

import { calculateNewRegimeTax, calculateOldRegimeTax } from "@/lib/finance/tax";
import { formatCurrency } from "@/lib/utils";
import { SectionCard } from "@/components/ui/section-card";

export function TaxPlanner() {
  const [inputs, setInputs] = useState({
    taxableIncome: 0,
    section80c: 0,
    nps80ccd1b: 0,
    section80d: 0,
    section80e: 0,
    ltcg: 0,
    stcg: 0
  });

  const totalDeductions = inputs.section80c + inputs.nps80ccd1b + inputs.section80d + inputs.section80e;

  const comparison = useMemo(() => {
    const oldTax = calculateOldRegimeTax(inputs.taxableIncome, totalDeductions);
    const newTax = calculateNewRegimeTax(inputs.taxableIncome);
    return {
      oldTax,
      newTax,
      betterRegime: oldTax < newTax ? "Old regime currently lower" : newTax < oldTax ? "New regime currently lower" : "Both regimes are equal"
    };
  }, [inputs.taxableIncome, totalDeductions]);

  return (
    <div className="grid gap-4 xl:grid-cols-[minmax(0,1fr)_360px]">
      <SectionCard title="Tax regime comparison" eyebrow="Educational estimate only">
        <div className="grid gap-3 sm:grid-cols-2">
          <NumberInput label="Taxable income" value={inputs.taxableIncome} onChange={(value) => setInputs((state) => ({ ...state, taxableIncome: value }))} />
          <NumberInput label="80C total" value={inputs.section80c} onChange={(value) => setInputs((state) => ({ ...state, section80c: value }))} />
          <NumberInput label="NPS 80CCD(1B)" value={inputs.nps80ccd1b} onChange={(value) => setInputs((state) => ({ ...state, nps80ccd1b: value }))} />
          <NumberInput label="80D health insurance" value={inputs.section80d} onChange={(value) => setInputs((state) => ({ ...state, section80d: value }))} />
          <NumberInput label="80E education loan interest" value={inputs.section80e} onChange={(value) => setInputs((state) => ({ ...state, section80e: value }))} />
          <NumberInput label="LTCG + STCG tracking" value={inputs.ltcg + inputs.stcg} onChange={(value) => setInputs((state) => ({ ...state, ltcg: value, stcg: 0 }))} />
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          <TaxOutput label="Old regime estimate" value={formatCurrency(comparison.oldTax)} />
          <TaxOutput label="New regime estimate" value={formatCurrency(comparison.newTax)} />
          <TaxOutput label="Current reading" value={comparison.betterRegime} />
        </div>
      </SectionCard>

      <SectionCard title="Guardrails" eyebrow="Compliance">
        <div className="space-y-3 text-sm leading-6 text-ink/70">
          <p>Tax saving only applies if the user has taxable income.</p>
          <p>{inputs.taxableIncome <= 0 ? "Tax deduction not usable until taxable income exists." : "Deductions are being considered against taxable income."}</p>
          <p>{inputs.section80c > 150000 ? "80C exceeds ₹1.5L, so the excess has no extra 80C benefit." : "80C is within the usual cap."}</p>
          <p>{inputs.nps80ccd1b > 50000 ? "NPS 80CCD(1B) exceeds ₹50k, so the excess has no extra benefit under that section." : "NPS 80CCD(1B) is within the usual cap."}</p>
          <p>Consult a CA for personal tax filing.</p>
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

function TaxOutput({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs uppercase tracking-[0.18em] text-ink/45">{label}</div>
      <div className="mt-2 text-lg font-semibold text-accent">{value}</div>
    </div>
  );
}