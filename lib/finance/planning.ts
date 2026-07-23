import type { GoalProjection, RetirementScenario } from "@/lib/types";

export function calculateTravelGoal(input: {
  currentAge: number;
  targetAge: number;
  baseAnnualCostToday: number;
  travelInflation: number;
  expectedReturn: number;
  travelYears: number;
  currentCorpus: number;
}): GoalProjection {
  const yearsRemaining = Math.max(input.targetAge - input.currentAge, 0);
  const firstYearCost = input.baseAnnualCostToday * (1 + input.travelInflation) ** yearsRemaining;
  const realReturn = (1 + input.expectedReturn) / (1 + input.travelInflation) - 1;
  const drawdownFactor = realReturn <= 0
    ? input.travelYears
    : (1 - (1 + realReturn) ** -input.travelYears) / realReturn;
  const corpusAtGoal = firstYearCost * drawdownFactor;
  const futureValueGap = Math.max(corpusAtGoal - input.currentCorpus * (1 + input.expectedReturn) ** yearsRemaining, 0);
  const monthlyRate = input.expectedReturn / 12;
  const months = Math.max(yearsRemaining * 12, 1);
  const sipFactor = monthlyRate === 0 ? months : ((1 + monthlyRate) ** months - 1) / monthlyRate;
  const monthlySip = futureValueGap / sipFactor;

  return {
    corpusAtGoal,
    monthlySip,
    yearsRemaining
  };
}

export function calculateRetirementScenarios(input: {
  currentAge: number;
  retirementAge: number;
  currentCorpus: number;
  monthlyContribution: number;
  targetCorpus: number;
  inflationRate: number;
}): { inflationAdjustedTargetToday: number; scenarios: RetirementScenario[] } {
  const years = Math.max(input.retirementAge - input.currentAge, 0);
  const months = Math.max(years * 12, 1);
  const inflationAdjustedTargetToday = input.targetCorpus / (1 + input.inflationRate) ** years;

  const scenarios = [
    { label: "Conservative", expectedReturn: 0.08 },
    { label: "Base", expectedReturn: 0.1 },
    { label: "Optimistic", expectedReturn: 0.12 }
  ].map((scenario) => {
    const monthlyRate = scenario.expectedReturn / 12;
    const currentCorpusFuture = input.currentCorpus * (1 + scenario.expectedReturn) ** years;
    const contributionFuture =
      monthlyRate === 0
        ? input.monthlyContribution * months
        : input.monthlyContribution * (((1 + monthlyRate) ** months - 1) / monthlyRate);
    const futureValue = currentCorpusFuture + contributionFuture;
    return {
      ...scenario,
      futureValue,
      gap: Math.max(input.targetCorpus - futureValue, 0)
    };
  });

  return {
    inflationAdjustedTargetToday,
    scenarios
  };
}
