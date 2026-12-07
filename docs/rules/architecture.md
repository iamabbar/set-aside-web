# Architecture

The goal: any feature can be read, changed or deleted without touching the others, and the UI never knows how the API works.

## Layers

```
pages  →  feature components  →  hooks (queries/mutations)  →  api/  →  client.ts  →  fetch
   ↘            ↘                                ↘
    src/components (design system)    lib/ (money, dates, format, auth)
```

Dependencies point one way only, from left to right and down.

| Layer | Owns | May import | Must not import |
|---|---|---|---|
| `src/components` | Design-system UI, no data | `react-aria-components`, `lib/format` | `features/`, `api/`, routing |
| `src/lib` | Pure helpers: money, dates, formatting, token storage | nothing app-specific | React, `api/`, `features/` |
| `src/api` | HTTP client, generated types, endpoint functions, query keys, DTO ↔ model mapping | `lib/` | React components, `features/` |
| `src/features/<area>/hooks` | TanStack Query hooks for that area | `api/`, `lib/` | other features' internals |
| `src/features/<area>/components` | UI specific to the area | `components/`, own hooks, `lib/` | `api/` directly, other features |
| `src/features/<area>/pages` | Route screens: layout and states | own components and hooks, `components/` | `api/` directly |

- A feature only exposes what other code needs, through `features/<area>/index.ts`. Importing deep into another feature (`features/bills/components/x`) is not allowed.
- Shared logic used by two features moves down to `lib/` (pure) or `components/` (UI). It is never copied.
- `oxlint` import rules enforce the direction where possible. A review checks the rest.

## Data

- **The server owns the data.** All of it goes through TanStack Query, and component state holds only UI state (an open sheet, a selected tab, a form draft).
- No global store (Redux, Zustand). The URL holds shareable state (filters, the selected bill) as search params.
- Query keys live in `api/queryKeys.ts` as factories (`keys.bills.detail(id)`). Never write them inline.
- `api/` maps API responses to app models once: money strings → integer cents, dates → `Date` (UTC). Components only ever see app models.
- Mutations invalidate their own keys and `keys.balance()`. Optimistic updates only where the canvas shows instant feedback (Undo toasts).

## Components

- One component, one job. More than ~150 lines or several unrelated states means split it.
- Props are typed with an explicit `interface XProps`. No prop spreading onto DOM elements without a reason.
- Presentational components get data through props. Only pages and feature containers call hooks.
- Every async view handles all four states (loading, empty, error, data) explicitly, usually with a small `<QueryState>` helper rather than nested ternaries.

## Naming and files

- Files: `PascalCase.tsx` for components, `camelCase.ts` for everything else. A component's CSS and tests sit next to it: `Button.tsx`, `Button.css`, `Button.test.tsx`.
- Hooks: `useBills`, `useBill(id)`, `usePayBill()`. Pages: `BillsPage`, `BillDetailPage`.
- Domain words match the app's language: **bill** (not recurring payment) in UI code, **recurringPayment** only inside `api/` where it maps to the API.
- No `utils.ts` or `helpers.ts` dumping grounds. Name files by what they do (`money.ts`, `nextPayday.ts`).

## Errors

- `api/client.ts` turns every failed response into a typed `ApiError { status, messages[] }`. Nothing else parses error bodies.
- 401 is handled once, globally (logged-out flow). Pages never check for it.
- Each feature maps known API messages to the canvas copy in one place (`features/<area>/errors.ts`).
- A React error boundary per route shows the calm error card. Unexpected errors never show a blank screen.

## Decisions

Record any change to this architecture or the stack as a short note in `docs/decisions/NNN-title.md` (context, decision, consequences), with one decision per file.
