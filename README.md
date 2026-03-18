# Durable Stream Charts

Durable Stream Charts is a local dashboard prototype built with Next.js, Tailwind CSS, Tremor, and GridStack.

It currently includes:
- a fixed left sidebar
- an `Overview` route with draggable GridStack widgets
- a separate `Timeline` route
- mock realtime updates every 3 seconds
- newest timeline traces inserted at the top of the feed
- a Figma-aligned visual pass for the main dashboard shell

## Stack

- Next.js 14 App Router
- React 18
- Tailwind CSS
- GridStack
- Tremor
- TypeScript

## Getting Started

Install dependencies:

```bash
npm install
```

Start the local development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Routes

- `/` for `Overview`
- `/timeline` for `Timeline`

## Current Data Status

The project does **not** use a real backend yet.

All dashboard values are powered by local mock data in [`lib/mock-data.ts`](./lib/mock-data.ts):

- `createInitialDashboardData()` defines the initial values
- `advanceDashboardData()` simulates live updates
- `DashboardShell` refreshes data every 3 seconds with a browser-side interval

If you want to connect a real API later, the cleanest next step is to replace the mock state flow inside [`components/dashboard/dashboard-shell.tsx`](./components/dashboard/dashboard-shell.tsx) with fetched or streamed data.

## Key Files

- [`app/page.tsx`](./app/page.tsx): Overview route
- [`app/timeline/page.tsx`](./app/timeline/page.tsx): Timeline route
- [`components/dashboard/dashboard-shell.tsx`](./components/dashboard/dashboard-shell.tsx): shared shell and route-aware content switching
- [`components/dashboard/sidebar.tsx`](./components/dashboard/sidebar.tsx): left navigation
- [`components/dashboard/grid-canvas.tsx`](./components/dashboard/grid-canvas.tsx): GridStack canvas
- [`components/dashboard/widgets.tsx`](./components/dashboard/widgets.tsx): Overview widgets
- [`components/dashboard/timeline-view.tsx`](./components/dashboard/timeline-view.tsx): Timeline page UI
- [`lib/mock-data.ts`](./lib/mock-data.ts): mock data and layout definitions
- [`app/globals.css`](./app/globals.css): global styling

## Verification

Before handing off, run:

```bash
npm run lint
npm run build
```

The project is configured so `next dev` writes to `.next-dev` and `next build`
writes to `.next`. This avoids local dev-server corruption when someone runs a
production build during active development.

## Notes For Handoff

- `.next` should not be committed
- `.next-dev` should not be committed
- `node_modules` should not be committed
- the current implementation is optimized for local UI iteration
- overview uses GridStack for draggable layout, while timeline is a separate route-level view
