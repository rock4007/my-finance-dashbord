<div align="center">

<img src="https://img.shields.io/badge/Next.js-15.3-black?logo=next.js&logoColor=white&style=for-the-badge" />
<img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black&style=for-the-badge" />
<img src="https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white&style=for-the-badge" />
<img src="https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white&style=for-the-badge" />
<img src="https://img.shields.io/badge/Prisma-6-2D3748?logo=prisma&logoColor=white&style=for-the-badge" />
<img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&logoColor=white&style=for-the-badge" />
<img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white&style=for-the-badge" />

<br/><br/>

# 📊 Indian Stock Fundamental Analyser + Personal Fund Manager

**Compliance-first personal finance dashboard built for Indian long-term investors.**  
Track your portfolio, analyse stocks, plan goals, and file taxes — all with a hard rule: no fabricated data, no buy/sell signals.

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-my--finance--dashbord.vercel.app-b2ff9e?style=flat-square)](https://my-finance-dashbord.vercel.app)
[![License](https://img.shields.io/badge/license-Private-red?style=flat-square)](#)
[![TypeScript](https://img.shields.io/badge/typecheck-passing-22c55e?style=flat-square&logo=typescript)](#)

> ⚠️ **This is not investment advice or SEBI-registered research.**

</div>

---

## 🖼️ Screenshots

<div align="center">

| Dashboard | Stock Analyser |
|-----------|---------------|
| ![Dashboard](https://placehold.co/600x380/071b17/b2ff9e?text=Dashboard+Overview) | ![Stock Analyser](https://placehold.co/600x380/071b17/b2ff9e?text=Stock+Analyser+Workbench) |

| Goal Planner | Tax Planner |
|-------------|-------------|
| ![Goals](https://placehold.co/600x380/071b17/b2ff9e?text=Goal+Planner) | ![Tax](https://placehold.co/600x380/071b17/b2ff9e?text=Tax+Planner+Old+vs+New+Regime) |

</div>

---

## ✨ Features

| Module | What it does |
|--------|-------------|
| **Dashboard** | Live risk signal cards, provider health status, asset allocation chart, editable values persisted in localStorage |
| **Portfolio** | Track Indian stocks, mutual funds, ELSS, debt, gold ETF, physical gold, SGB, emergency & medical reserves |
| **Stock Analyser** | 8-tab workbench (View · Snapshot · Valuation · Growth · Health · Returns · Peers · Ownership) — blocked until stock + horizon are entered |
| **Mutual Funds** | Equity, index, ELSS, debt, and global funds with data-source status badges |
| **Gold** | ETF, physical gold, and SGB — with tax treatment context |
| **Goal Planner** | SIP calculator for travel-at-48 and retirement-at-59 with Conservative / Base / Optimistic scenarios |
| **Tax Planner** | Old vs new regime comparison, 80C / 80CCD(1B) / 80D tracking, real 2024-25 slab maths |
| **Expense Tracker** | Investable surplus, SIP step-up discipline |
| **Reports** | One-click PDF, CSV, and Excel-friendly CSV export with compliance disclaimer baked in |
| **Settings** | Optional 2FA placeholder, broker credential management |

---

## 🛡️ Compliance guardrails (hard-coded)

- ❌ Never buy / sell / target price recommendations  
- ❌ Never fabricate market data  
- ✅ When live data is unavailable → `🚩 DATA UNAVAILABLE — verify manually.`  
- ✅ Broker failures never crash the app — manual entry is always the fallback  
- ✅ Monitoring apps stay in placeholder mode until a legal server-side integration is wired  
- ✅ All exports include the compliance disclaimer

---

## 🏗️ Tech stack

```
Frontend   Next.js 15 App Router · React 19 · TypeScript (strict) · Tailwind CSS 3
Charts     Recharts
Database   PostgreSQL 16 · Prisma 6 ORM
Auth       NextAuth v5 (beta) · Credentials provider · JWT sessions
PDF        @react-pdf/renderer
Deploy     Vercel (GitHub Actions CI)
```

---

## 🚀 Local setup

### Prerequisites

- Node.js ≥ 20
- PostgreSQL 16 database
- `npm` or compatible package manager

### 1 — Clone and install

```bash
git clone https://github.com/rock4007/my-finance-dashbord.git
cd my-finance-dashbord
npm install
```

### 2 — Configure environment

```bash
cp .env.example .env
```

Edit `.env` and fill in at minimum:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/finance_dashboard"
AUTH_SECRET="a-long-random-secret-minimum-32-chars"
AUTH_TRUST_HOST="true"
NEXTAUTH_URL="http://localhost:3000"
```

### 3 — Set up the database

```bash
npm run prisma:migrate   # runs migrations
npm run prisma:generate  # generates Prisma client
```

### 4 — Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 🌐 Production deployment (Vercel)

The project ships with a GitHub Actions workflow at `.github/workflows/vercel-deploy.yml`.

Add these secrets to your GitHub repository (**Settings → Secrets → Actions**):

| Secret | Where to find it |
|--------|-----------------|
| `VERCEL_TOKEN` | Vercel → Account Settings → Tokens |
| `VERCEL_ORG_ID` | Vercel → Team Settings → General |
| `VERCEL_PROJECT_ID` | Vercel → Project Settings → General |

Also add these **environment variables** to your Vercel project:

```
DATABASE_URL
AUTH_SECRET
AUTH_TRUST_HOST=true
NEXTAUTH_URL=https://my-finance-dashbord.vercel.app
```

Push to `main` — Vercel deploys automatically.

---

## 🔑 Environment variables reference

<details>
<summary>Required</summary>

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `AUTH_SECRET` | NextAuth signing secret (≥ 32 chars) |
| `AUTH_TRUST_HOST` | Set to `true` on hosted platforms |
| `NEXTAUTH_URL` | Canonical URL of the app |

</details>

<details>
<summary>Optional — broker credentials (server-side only)</summary>

| Variable | Provider |
|----------|----------|
| `GROWW_API_KEY` / `GROWW_API_SECRET` | Groww |
| `ZERODHA_API_KEY` / `ZERODHA_API_SECRET` | Zerodha Kite Connect |
| `UPSTOX_API_KEY` / `UPSTOX_API_SECRET` | Upstox |
| `ANGEL_ONE_API_KEY` / `ANGEL_ONE_CLIENT_CODE` / `ANGEL_ONE_TOTP_SECRET` | Angel One SmartAPI |
| `MONEYVIEW_API_KEY` | Moneyview (placeholder) |
| `TICKERTAPE_API_KEY` | Tickertape (placeholder) |
| `INDMONEY_API_KEY` | INDmoney (placeholder) |
| `ET_MONEY_API_KEY` | ET Money (placeholder) |
| `KUVERA_API_KEY` | Kuvera (placeholder) |
| `VALUE_RESEARCH_API_KEY` | Value Research (placeholder) |

</details>

<details>
<summary>Optional — alerts</summary>

| Variable | Description |
|----------|-------------|
| `ALERT_EMAIL_FROM` | Sender email address |
| `SMTP_HOST` / `SMTP_PORT` / `SMTP_USER` / `SMTP_PASS` | SMTP config |
| `TELEGRAM_BOT_TOKEN` / `TELEGRAM_CHAT_ID` | Telegram alerts |

</details>

---

## 🗄️ Database schema

```
User → PortfolioAsset → Transaction
     → Goal
     → Alert
     → BrokerConnection
     → TaxRecord
     → MonthlyReport
     → AuditLog
     → Account / Session / VerificationToken  (NextAuth)
```

All tables support cascade deletes. Full schema: [`prisma/schema.prisma`](prisma/schema.prisma)

---

## 📡 API routes

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/[...nextauth]` | GET/POST | NextAuth handlers |
| `/api/stocks/analyze` | GET | Stock analyser report (stub) |
| `/api/providers/status` | GET | Provider health check |
| `/api/reports/export/[format]` | GET | Export as `pdf`, `csv`, or `excel-csv` |

---

## 🧰 Useful scripts

```bash
npm run dev            # start dev server
npm run build          # production build
npm run typecheck      # tsc --noEmit
npm run lint           # ESLint
npm run prisma:migrate # run DB migrations
npm run prisma:generate # regenerate Prisma client
npm run prisma:seed    # seed (intentionally empty — populate after deploy)
```

---

## ⚖️ Legal disclaimer

This software is for personal educational use only. It does not constitute investment advice, financial planning services, or SEBI-registered research. All portfolio values shown are based on manually entered or externally verified data. The author accepts no liability for financial decisions made based on this tool.

---

<div align="center">
Made with ☕ for long-term investing discipline
</div>


- Next.js App Router with TypeScript and Tailwind CSS
- PostgreSQL + Prisma schema for users, assets, transactions, goals, alerts, broker connections, tax records, monthly reports, and audit logs
- Auth.js / NextAuth credentials flow with secure session handling and an optional 2FA placeholder
- Server-side broker and data-provider adapter layer for Groww, Zerodha Kite Connect, Upstox, Angel One SmartAPI, AMFI NAV, NSE/BSE fallback where legally allowed, plus monitoring-app placeholders for Moneyview, Tickertape, INDmoney, ET Money, Kuvera, and Value Research
- 8-tab stock analyser that blocks analysis until both stock and horizon are provided
- Mutual fund, gold, goals, tax, expenses, reports, and settings modules
- PDF and CSV export endpoints with compliance disclaimer baked in
- Rule-based educational planning signals without buy/sell/target recommendations

## Compliance guardrails

- Never provide buy, sell, or target price recommendations.
- Only provide educational portfolio insights.
- Always show the disclaimer: This is not investment advice or SEBI-registered research.
- Never fabricate data.
- When live data is unavailable, show: 🚩 DATA UNAVAILABLE — verify manually.
- Broker failures must not crash the app. Manual entry remains the fallback path.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Recharts
- PostgreSQL
- Prisma
- Auth.js / NextAuth
- Server-side API routes
- PDF / CSV export

## Local setup

1. Copy `.env.example` to `.env` and fill in the values you actually have.
2. Install dependencies.

```bash
npm install
```

3. Generate the Prisma client.

```bash
npm run prisma:generate
```

4. Run Prisma migrations against PostgreSQL.

```bash
npm run prisma:migrate
```

5. Start the app.

```bash
npm run dev
```

6. Open `http://localhost:3000`.

## Environment variables

Required:

- `DATABASE_URL`: PostgreSQL connection string
- `AUTH_SECRET`: Auth.js signing secret
- `AUTH_TRUST_HOST`: usually `true` in hosted environments
- `NEXTAUTH_URL`: canonical application URL

Optional provider credentials, server-side only:

- `GROWW_API_KEY`
- `GROWW_API_SECRET`
- `ZERODHA_API_KEY`
- `ZERODHA_API_SECRET`
- `UPSTOX_API_KEY`
- `UPSTOX_API_SECRET`
- `ANGEL_ONE_API_KEY`
- `ANGEL_ONE_CLIENT_CODE`
- `ANGEL_ONE_TOTP_SECRET`
- `MONEYVIEW_API_KEY`
- `TICKERTAPE_API_KEY`
- `INDMONEY_API_KEY`
- `ET_MONEY_API_KEY`
- `KUVERA_API_KEY`
- `VALUE_RESEARCH_API_KEY`

Optional alert placeholders:

- `ALERT_EMAIL_FROM`
- `SMTP_HOST`
- `SMTP_PORT`
- `SMTP_USER`
- `SMTP_PASS`
- `TELEGRAM_BOT_TOKEN`
- `TELEGRAM_CHAT_ID`

## Database setup

The Prisma schema includes these primary models:

- `User`
- `PortfolioAsset`
- `Transaction`
- `Goal`
- `Alert`
- `BrokerConnection`
- `TaxRecord`
- `MonthlyReport`
- `AuditLog`

Auth.js support models are also included:

- `Account`
- `Session`
- `VerificationToken`

## Broker API limitations

- Provider adapters are structured to run on the server only.
- Credentials must never be exposed to the browser.
- Out of the box, adapters return `AUTH_REQUIRED` or `DATA_UNAVAILABLE` until legal credentials and entitlements are configured.
- Manual entry remains available when broker sync is unavailable, rate-limited, or legally restricted.
- Monitoring apps are listed as placeholders only. They stay in manual or unavailable mode until you wire a compliant server-side integration.

## Data-source and legal limitations

- AMFI NAV data may still require manual verification for operational accuracy.
- NSE/BSE fallback should only be enabled where your data usage rights allow it.
- The stock analyser surfaces source metadata fields, but it intentionally avoids inventing metrics when no verified feed is configured.
- If a data feed fails, the UI shows `🚩 DATA UNAVAILABLE — verify manually.`

## Available modules

- Dashboard with risk cards, provider health, and charts
- Portfolio tracker for stocks, mutual funds, debt funds, gold, SGB, emergency and medical reserves
- Stock analyser with View, Snapshot, Valuation, Growth, Health, Returns, Peers, and Ownership tabs
- Mutual fund tracker covering equity, ELSS, index, debt, and global funds
- Gold module for ETF, physical gold, and SGB treatment rules
- Goal planner for emergency, medical, marriage, gold, travel-at-48, and retirement-at-59
- Tax planner for old vs new regime comparison and deduction tracking
- Expense tracker for surplus, SIP step-up, and funding discipline
- Reports for PDF, CSV, and Excel-friendly CSV export
- Settings for provider connection health and security notes

## Deployment

1. Provision PostgreSQL.
2. Set all required environment variables in your deployment platform.
3. Run Prisma generate and migrations during deploy.
4. Keep broker credentials in server-only secrets.
5. Verify that compliance disclaimers appear in the UI and exported reports.

Example production build commands:

```bash
npm install
npm run prisma:generate
npm run build
```

## Deploy on Vercel

One-click import link:

- https://vercel.com/new/clone?repository-url=https://github.com/rock4007/my-finance-dashbord

1. Push this repository to GitHub.
2. In Vercel, click Add New Project and import this repository.
3. Keep Framework Preset as Next.js.
4. In Project Settings -> Environment Variables, add all required variables:
	- `DATABASE_URL`
	- `AUTH_SECRET`
	- `AUTH_TRUST_HOST=true`
	- `NEXTAUTH_URL=https://<your-vercel-domain>`
	- Optional broker, monitor-app, and alert vars from `.env.example`
5. Deploy.

Important Prisma note for Vercel:

- `postinstall` runs `prisma generate` automatically during Vercel install.
- Run schema migrations with `npx prisma migrate deploy` from CI or a trusted release job against production DB.
- Do not expose database credentials or provider keys to client-side code.

After first deploy:

1. Open your deployed URL.
2. Verify the disclaimer appears in app views and exports.
3. Confirm provider statuses show explicit `AUTH_REQUIRED` or `🚩 DATA UNAVAILABLE — verify manually.` where applicable.

### Optional GitHub auto-deploy

This repo includes [vercel-deploy.yml](.github/workflows/vercel-deploy.yml) to deploy:

- Preview on pull requests to main
- Production on push to main

Add these GitHub repository secrets before enabling auto-deploy:

- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

## Notes

- Tax estimates are educational and should be verified before filing.
- Consult a CA for personal tax filing.
- Optional 2FA is a placeholder until you wire your preferred second-factor flow.
- Seed data is intentionally empty to avoid fabricated financial records.