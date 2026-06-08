# VibeTrip

VibeTrip is a polished MVP for a personalized holiday package planner. Users choose a destination, answer button-based travel preference questions, and receive a ranked shortlist of mock flight + hotel packages with scores, explanations, pros, tradeoffs, saved packages, and a placeholder availability CTA.

This MVP intentionally does not include live prices, booking, checkout, payments, scraping, authentication, or real supplier availability.

## Features

- Next.js App Router, TypeScript, Tailwind CSS
- Landing page inspired by a modern travel startup UI
- Guided multi-step trip preference quiz
- Ranked package results with match scores and explanations
- Package detail modal and saved packages via `localStorage`
- Mock package catalog across 10 destinations
- Supplier-ready package search use case in `lib/packageSearch.ts`
- Unit tests for scoring, search fallback, personalization, and health checks
- `/api/health` smoke-test endpoint

## Getting Started

Install dependencies:

```bash
npm install
```

Run the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

Run the full local check:

```bash
npm run check
```

Or run checks individually:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

Run smoke checks against a running app:

```bash
npm run smoke
```

Run smoke checks against a deployed URL:

```bash
BASE_URL=https://your-vibetrip-url.vercel.app npm run smoke
```

## Useful Routes

- `/` - landing page
- `/planner` - guided preference quiz
- `/api/packages/search` - POST ranked mock packages
- `/api/health` - deployment smoke-test metadata

## Deployment

The project is configured for Vercel in `vercel.json`.

Before deploying:

```bash
npm run check
```

After deploying, verify the live app:

```bash
BASE_URL=https://your-vibetrip-url.vercel.app npm run smoke
```

Direct deployment uploads the project code and build context to Vercel, so it should only be run after explicit approval.

## Mock Supplier Boundary

The current supplier is mock-only. The clean integration point is:

- `PackageSearchAdapter` in `lib/types.ts`
- `searchRankedPackages()` in `lib/packageSearch.ts`
- `mockPackageAdapter` in `lib/mockPackages.ts`

To add a real supplier, create a new adapter that returns `HolidayPackage[]`, then pass it into `searchRankedPackages()` or choose it by environment in the API route.

## Product Guardrails

- Do not claim packages are live or bookable until real supplier availability is integrated.
- Keep "Check availability" as a placeholder CTA for now.
- Do not add payment, checkout, or legal travel package terms in this MVP stage.
