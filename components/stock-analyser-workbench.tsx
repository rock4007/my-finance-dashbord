"use client";

import { useState, useTransition } from "react";

import { STOCK_ANALYSER_TABS } from "@/lib/constants";
import { formatDate } from "@/lib/utils";
import type { StockAnalyserReport } from "@/lib/types";
import { ProviderStatusBadge } from "@/components/ui/status-badge";
import { SectionCard } from "@/components/ui/section-card";

export function StockAnalyserWorkbench() {
  const [stock, setStock] = useState("");
  const [horizon, setHorizon] = useState("");
  const [report, setReport] = useState<StockAnalyserReport | null>(null);
  const [activeTab, setActiveTab] = useState<(typeof STOCK_ANALYSER_TABS)[number]>("View");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (!stock.trim() || !horizon.trim()) {
      setReport(null);
      setError("Enter both a stock identifier and an investment horizon before analysing.");
      return;
    }

    startTransition(async () => {
      const response = await fetch(`/api/stocks/analyze?symbol=${encodeURIComponent(stock)}&horizon=${encodeURIComponent(horizon)}`);
      const payload = (await response.json()) as StockAnalyserReport | { error: string };

      if (!response.ok || "error" in payload) {
        setReport(null);
        setError("error" in payload ? payload.error : "Unable to generate report.");
        return;
      }

      setActiveTab("View");
      setReport(payload);
    });
  }

  return (
    <div className="grid gap-4 xl:grid-cols-[360px_minmax(0,1fr)]">
      <SectionCard title="Input" eyebrow="Required before analysis">
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm text-ink/80">
            Stock name / NSE / BSE ticker
            <input
              value={stock}
              onChange={(event) => setStock(event.target.value)}
              placeholder="Example: TCS or NSE:TCS"
              className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-ink outline-none placeholder:text-ink/35"
            />
          </label>
          <label className="grid gap-2 text-sm text-ink/80">
            Investment horizon
            <input
              value={horizon}
              onChange={(event) => setHorizon(event.target.value)}
              placeholder="Example: 10 years"
              className="rounded-2xl border border-white/10 bg-black/10 px-4 py-3 text-ink outline-none placeholder:text-ink/35"
            />
          </label>
          <button
            type="submit"
            className="rounded-2xl bg-accent px-4 py-3 text-sm font-semibold text-canvas transition hover:bg-accentStrong disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isPending}
          >
            {isPending ? "Generating..." : "Generate 8-tab report"}
          </button>
        </form>
        <p className="mt-4 text-sm leading-6 text-ink/65">
          The analyser never returns buy, sell, or target price calls. Metrics show verified sources or explicit unavailable states only.
        </p>
        {error ? <p className="mt-3 text-sm text-danger">{error}</p> : null}
      </SectionCard>

      <SectionCard title="Report" eyebrow="Default tab: View">
        {!report ? (
          <div className="rounded-2xl border border-dashed border-white/15 p-6 text-sm leading-6 text-ink/60">
            Enter both fields to unlock the 8-tab report. Until then, analysis remains intentionally blocked.
          </div>
        ) : (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              {STOCK_ANALYSER_TABS.map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={tab === activeTab ? "rounded-full bg-accent px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-canvas" : "rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-ink/70"}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div className="rounded-2xl border border-white/10 bg-black/10 p-4 text-sm text-ink/70">
              Generated for {report.symbol} with horizon {report.horizon}. Last refresh: {formatDate(report.generatedAt)}.
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {report.tabs[activeTab].map((metric) => (
                <article key={`${activeTab}-${metric.label}`} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <h3 className="text-sm font-semibold text-ink">{metric.label}</h3>
                    <ProviderStatusBadge status={metric.status} />
                  </div>
                  <p className="mb-4 text-lg font-semibold text-accent">{metric.value}</p>
                  <dl className="space-y-2 text-xs leading-5 text-ink/60">
                    <div className="flex justify-between gap-4">
                      <dt>Source</dt>
                      <dd>{metric.sourceName}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Source URL</dt>
                      <dd className="truncate text-right">{metric.sourceUrl || "Unavailable"}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt>Last updated</dt>
                      <dd>{formatDate(metric.lastUpdated)}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        )}
      </SectionCard>
    </div>
  );
}