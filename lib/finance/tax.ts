export function calculateOldRegimeTax(taxableIncome: number, deductions: number) {
  const netIncome = Math.max(taxableIncome - deductions - 50000, 0);
  return applySlabs(netIncome, [
    { upto: 250000, rate: 0 },
    { upto: 500000, rate: 0.05 },
    { upto: 1000000, rate: 0.2 },
    { upto: Infinity, rate: 0.3 }
  ]);
}

export function calculateNewRegimeTax(taxableIncome: number) {
  const netIncome = Math.max(taxableIncome - 75000, 0);
  if (netIncome <= 1200000) {
    return 0;
  }

  return applySlabs(netIncome, [
    { upto: 400000, rate: 0 },
    { upto: 800000, rate: 0.05 },
    { upto: 1200000, rate: 0.1 },
    { upto: 1600000, rate: 0.15 },
    { upto: 2000000, rate: 0.2 },
    { upto: 2400000, rate: 0.25 },
    { upto: Infinity, rate: 0.3 }
  ]);
}

function applySlabs(income: number, slabs: Array<{ upto: number; rate: number }>) {
  let remaining = income;
  let previousLimit = 0;
  let tax = 0;

  for (const slab of slabs) {
    if (remaining <= 0) {
      break;
    }

    const taxableSlice = Math.min(remaining, slab.upto - previousLimit);
    tax += taxableSlice * slab.rate;
    remaining -= taxableSlice;
    previousLimit = slab.upto;
  }

  return tax;
}
