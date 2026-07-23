import { DATA_UNAVAILABLE_MESSAGE, PROVIDER_CATALOG } from "@/lib/constants";
import type { Metric, ProviderHealth, StockAnalyserReport } from "@/lib/types";

function unavailableMetric(label: string): Metric {
  return {
    label,
    value: DATA_UNAVAILABLE_MESSAGE,
    sourceName: "Unavailable",
    sourceUrl: "",
    lastUpdated: new Date(0).toISOString(),
    status: "DATA_UNAVAILABLE"
  };
}

export function buildUnavailableStockReport(symbol: string, horizon: string): StockAnalyserReport {
  return {
    symbol,
    horizon,
    generatedAt: new Date().toISOString(),
    note: "Educational layout only. Enter broker or verified manual data before relying on any metric.",
    tabs: {
      View: [unavailableMetric("Analysis status"), unavailableMetric("Coverage note")],
      Snapshot: [unavailableMetric("Market cap"), unavailableMetric("Sector")],
      Valuation: [unavailableMetric("P/E"), unavailableMetric("P/B")],
      Growth: [unavailableMetric("Sales growth"), unavailableMetric("Profit growth")],
      Health: [unavailableMetric("Debt/Equity"), unavailableMetric("Interest coverage")],
      Returns: [unavailableMetric("ROE"), unavailableMetric("ROCE")],
      Peers: [unavailableMetric("Peer comparison"), unavailableMetric("Benchmark")],
      Ownership: [unavailableMetric("Promoter holding"), unavailableMetric("Pledged shares")]
    }
  };
}

export function getProviderStatuses(): ProviderHealth[] {
  return PROVIDER_CATALOG.map((provider) => ({
    key: provider.key,
    label: provider.label,
    status: provider.status,
    message: provider.message,
    manualFallback: true
  }));
}
