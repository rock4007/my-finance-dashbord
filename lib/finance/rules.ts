import type { RuleSignal } from "@/lib/types";

type RuleInput = {
  emergencyFund: number;
  medicalFund: number;
  monthlyExpenses: number;
  equityAllocation: number;
  singleStockAllocation: number;
  smallCapAllocation: number;
  goldAllocation: number;
  debtLiquidMonths: number;
  marriageOnTrack: boolean;
  travelOnTrack: boolean;
  retirementOnTrack: boolean;
  section80cUsed: number;
  nps80ccd1bUsed: number;
  promoterPledge?: number;
  debtToEquity?: number;
  interestCoverage?: number;
  mutualFundUnderperforming?: boolean;
};

export function evaluateRuleSignals(input: RuleInput): RuleSignal[] {
  const signals: RuleSignal[] = [];

  signals.push(
    input.emergencyFund < 300000
      ? {
          title: "Emergency fund priority",
          severity: "red",
          explanation: "Emergency fund is below ₹3L, so short-term safety reserves should be built before adding more portfolio risk."
        }
      : {
          title: "Emergency fund priority",
          severity: "green",
          explanation: "Emergency fund target of ₹3L is covered or ahead of plan."
        }
  );

  signals.push(
    input.medicalFund < 500000
      ? {
          title: "Medical reserve gap",
          severity: "amber",
          explanation: "Medical fund is below ₹5L. Add a dedicated reserve instead of relying fully on volatile assets."
        }
      : {
          title: "Medical reserve gap",
          severity: "green",
          explanation: "Medical reserve is aligned with the ₹5L target."
        }
  );

  if (!input.marriageOnTrack) {
    signals.push({
      title: "Marriage goal pacing",
      severity: "amber",
      explanation: "Marriage goal appears behind schedule. Increase safe allocation rather than stretching risk assets."
    });
  }

  if (!input.travelOnTrack) {
    signals.push({
      title: "Travel fund pacing",
      severity: "amber",
      explanation: "Travel fund is behind schedule. Review the required SIP increase in the goal planner."
    });
  }

  if (!input.retirementOnTrack) {
    signals.push({
      title: "Retirement gap",
      severity: "red",
      explanation: "Retirement goal is behind schedule. Use the scenario gap analysis to estimate the SIP increase needed."
    });
  }

  if (input.equityAllocation > 75) {
    signals.push({
      title: "High equity risk",
      severity: "amber",
      explanation: "Equity allocation is above 75%, which raises drawdown risk for near-term goals."
    });
  }

  if (input.singleStockAllocation > 15) {
    signals.push({
      title: "Concentration risk",
      severity: "red",
      explanation: "A single stock exceeds 15% of the portfolio, which increases concentration risk."
    });
  }

  if (input.smallCapAllocation > 20) {
    signals.push({
      title: "Small-cap volatility",
      severity: "amber",
      explanation: "Small-cap exposure is above 20%, which can amplify volatility."
    });
  }

  if (input.goldAllocation > 15) {
    signals.push({
      title: "Low-growth gold tilt",
      severity: "amber",
      explanation: "Gold allocation is above 15%. Gold can support resilience but may reduce long-run growth potential."
    });
  }

  if (input.debtLiquidMonths < 6) {
    signals.push({
      title: "Liquidity cushion",
      severity: "red",
      explanation: "Debt and liquid assets cover less than six months of expenses. Liquidity risk is elevated."
    });
  }

  if (input.section80cUsed > 150000) {
    signals.push({
      title: "80C excess",
      severity: "amber",
      explanation: "Section 80C usage exceeds ₹1.5L. The excess has no additional 80C tax benefit."
    });
  }

  if (input.nps80ccd1bUsed > 50000) {
    signals.push({
      title: "NPS extra contribution",
      severity: "amber",
      explanation: "NPS 80CCD(1B) usage exceeds ₹50k. The excess has no additional benefit under that section."
    });
  }

  if (input.mutualFundUnderperforming) {
    signals.push({
      title: "Fund underperformance",
      severity: "amber",
      explanation: "One or more funds are flagged as underperforming their benchmark for three years. Review the facts carefully, without treating this as advice."
    });
  }

  if ((input.promoterPledge ?? 0) > 10) {
    signals.push({
      title: "Ownership risk",
      severity: "red",
      explanation: "Promoter pledge is above 10%, which raises ownership and financing risk."
    });
  }

  if ((input.debtToEquity ?? 0) > 2) {
    signals.push({
      title: "Leverage risk",
      severity: "red",
      explanation: "Debt-to-equity is above 2, indicating elevated leverage risk."
    });
  }

  if ((input.interestCoverage ?? 99) < 1.5) {
    signals.push({
      title: "Debt servicing risk",
      severity: "red",
      explanation: "Interest coverage is below 1.5, which may signal debt servicing stress."
    });
  }

  return signals;
}
