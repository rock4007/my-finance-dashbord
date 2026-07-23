 export type SignalColor = "green" | "amber" | "red";

export type ProviderStatus = "LIVE" | "DELAYED" | "AUTH_REQUIRED" | "RATE_LIMITED" | "DATA_UNAVAILABLE" | "MANUAL";

export type Metric = {
  label: string;
  value: string;
  sourceName: string;
  sourceUrl: string;
  lastUpdated: string;
  status: ProviderStatus;
};

export type StockAnalyserReport = {
  symbol: string;
  horizon: string;
  generatedAt: string;
  tabs: Record<string, Metric[]>;
  note: string;
};

export type ProviderHealth = {
  key: string;
  label: string;
  status: ProviderStatus;
  message: string;
  manualFallback: boolean;
};

export type AssetMixRow = {
  name: string;
  value: number;
};

export type RuleSignal = {
  title: string;
  severity: SignalColor;
  explanation: string;
};

export type GoalProjection = {
  corpusAtGoal: number;
  monthlySip: number;
  yearsRemaining: number;
};

export type RetirementScenario = {
  label: string;
  expectedReturn: number;
  futureValue: number;
  gap: number;
};
