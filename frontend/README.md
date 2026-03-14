# FuelEU Compliance Dashboard

A production-grade React + TypeScript + Tailwind CSS dashboard for maritime FuelEU compliance, built with hexagonal (ports & adapters) architecture.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set API URL (optional — defaults to localhost:5000)
cp .env.example .env

# 3. Start development server
npm start
```

The app connects to your backend at `http://localhost:5000/api`.

---

## Architecture

```
src/
├── core/                         # Pure domain logic — no React, no HTTP
│   ├── domain/
│   │   ├── types.ts              # All domain interfaces & constants
│   │   └── useCases.ts           # Pure functions: filtering, validation, formatting
│   └── ports/
│       └── outbound.ts           # Repository interfaces (contracts)
│
├── adapters/
│   ├── infrastructure/
│   │   └── httpRepositories.ts   # HTTP implementations of all outbound ports
│   └── ui/
│       ├── components/
│       │   ├── Header.tsx
│       │   └── Tabs.tsx
│       ├── hooks/
│       │   ├── useRoutes.ts      # Inbound adapter for routes
│       │   ├── useComparison.ts  # Inbound adapter for comparison
│       │   ├── useBanking.ts     # Inbound adapter for banking
│       │   └── usePooling.ts     # Inbound adapter for pooling
│       └── pages/
│           ├── RoutesPage.tsx
│           ├── ComparePage.tsx
│           ├── BankingPage.tsx
│           └── PoolingPage.tsx
│
├── shared/
│   └── ui.tsx                    # Reusable UI primitives
│
├── App.tsx
└── index.tsx
```

### Hexagonal Pattern

- **Core** — domain types and use-case logic are completely decoupled from React and HTTP. They can be unit-tested without any framework.
- **Outbound ports** (`core/ports/outbound.ts`) — interfaces that define what the app needs from the outside world.
- **Infrastructure adapters** (`adapters/infrastructure/`) — HTTP fetch implementations of those ports.
- **UI adapters** (`adapters/ui/hooks/`) — React hooks that act as inbound ports, connecting pages to use-cases and repositories.

To swap the backend (e.g. GraphQL, mock), only `httpRepositories.ts` needs to change.

---

## Features

| Tab | API Endpoints Used |
|-----|--------------------|
| **Routes** | `GET /routes`, `POST /routes/:id/baseline` |
| **Compare** | `GET /routes/comparison` |
| **Banking** | `GET /compliance/cb`, `POST /banking/bank`, `POST /banking/apply`, `GET /banking/records` |
| **Pooling** | `GET /compliance/adjusted-cb`, `POST /pools` |

---

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `REACT_APP_API_URL` | `http://localhost:5000/api` | Backend API base URL |

---

## Tech Stack

- **React 18** + **TypeScript**
- **Tailwind CSS v3**
- **Recharts** — bar charts with reference lines
- **DM Mono** + **Syne** — typography
