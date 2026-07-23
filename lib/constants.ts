export const APP_NAME = "Indian Stock Fundamental Analyser + Personal Fund Manager";

export const COMPLIANCE_DISCLAIMER =
  "This is not investment advice or SEBI-registered research.";

export const DATA_UNAVAILABLE_MESSAGE = "🚩 DATA UNAVAILABLE — verify manually.";

export const SOURCE_STATUS_COPY = {
  AUTH_REQUIRED: "AUTH_REQUIRED",
  RATE_LIMITED: "RATE_LIMITED",
  DATA_UNAVAILABLE: DATA_UNAVAILABLE_MESSAGE,
  MANUAL: "Manual entry"
} as const;

export const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/stock-analyser", label: "Stock Analyser" },
  { href: "/mutual-funds", label: "Mutual Funds" },
  { href: "/gold", label: "Gold" },
  { href: "/goals", label: "Goals" },
  { href: "/tax", label: "Tax" },
  { href: "/expenses", label: "Expenses" },
  { href: "/reports", label: "Reports" },
  { href: "/settings", label: "Settings" }
] as const;

export const STOCK_ANALYSER_TABS = [
  "View",
  "Snapshot",
  "Valuation",
  "Growth",
  "Health",
  "Returns",
  "Peers",
  "Ownership"
] as const;

export const GOAL_TEMPLATES = [
  { name: "Emergency fund", targetAmount: 300000, description: "Priority reserve before long-duration risk assets." },
  { name: "Medical fund", targetAmount: 500000, description: "Dedicated medical liquidity cushion." },
  { name: "Marriage goal", targetAmount: 1250000, description: "Planned between age 31 and 32." },
  { name: "Mother gold goal", targetAmount: 200000, description: "Separate from family reserve physical gold." },
  { name: "International travel at 48", targetAmount: 0, description: "Calculated from inflation and travel assumptions." },
  { name: "Retirement at 59", targetAmount: 50000000, description: "Nominal minimum target before stress testing." }
] as const;

export const PROVIDER_CATALOG = [
  {
    key: "groww",
    label: "Groww",
    status: "AUTH_REQUIRED",
    message: "AUTH_REQUIRED - connect credentials on the server before syncing."
  },
  {
    key: "zerodha",
    label: "Zerodha Kite Connect",
    status: "AUTH_REQUIRED",
    message: "AUTH_REQUIRED - connect credentials on the server before syncing."
  },
  {
    key: "upstox",
    label: "Upstox",
    status: "AUTH_REQUIRED",
    message: "AUTH_REQUIRED - connect credentials on the server before syncing."
  },
  {
    key: "angel",
    label: "Angel One SmartAPI",
    status: "AUTH_REQUIRED",
    message: "AUTH_REQUIRED - connect credentials on the server before syncing."
  },
  {
    key: "amfi",
    label: "AMFI NAV Feed",
    status: "DATA_UNAVAILABLE",
    message: DATA_UNAVAILABLE_MESSAGE
  },
  {
    key: "nse-bse",
    label: "NSE/BSE fallback",
    status: "DATA_UNAVAILABLE",
    message: "Only enable exchange fallback where your data-use rights allow it. Verify manually."
  },
  {
    key: "moneyview",
    label: "Moneyview",
    status: "DATA_UNAVAILABLE",
    message: "🚩 DATA UNAVAILABLE — verify manually. No official server-side sync is configured for this monitoring app."
  },
  {
    key: "tickertape",
    label: "Tickertape",
    status: "DATA_UNAVAILABLE",
    message: "🚩 DATA UNAVAILABLE — verify manually. Use verified manual entries until a legal server-side integration exists."
  },
  {
    key: "indmoney",
    label: "INDmoney",
    status: "DATA_UNAVAILABLE",
    message: "🚩 DATA UNAVAILABLE — verify manually. Monitoring-app sync is not enabled by default."
  },
  {
    key: "et-money",
    label: "ET Money",
    status: "DATA_UNAVAILABLE",
    message: "🚩 DATA UNAVAILABLE — verify manually. Monitoring-app sync is not enabled by default."
  },
  {
    key: "kuvera",
    label: "Kuvera",
    status: "DATA_UNAVAILABLE",
    message: "🚩 DATA UNAVAILABLE — verify manually. Monitoring-app sync is not enabled by default."
  },
  {
    key: "value-research",
    label: "Value Research",
    status: "DATA_UNAVAILABLE",
    message: "🚩 DATA UNAVAILABLE — verify manually. Monitoring-app sync is not enabled by default."
  }
] as const;
