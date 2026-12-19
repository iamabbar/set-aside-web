# Set Aside — website

Set Aside is a calm personal budgeting website. It answers one question every time you open it: **how much can I actually spend?** Dark only, mobile first, and the phone and desktop layouts have the same features.

## Sources of truth

| What | Where |
|---|---|
| Rules and states per page | `docs/design/pages/*.md`: one file per screen area, with its rules and every frame drawn for it |
| Tokens, components, brand guide | `docs/design/system/`: `README.md`, `tokens.json`, `index.d.ts` (props), `bundle.css` (classes), `components/<Name>.md` |
| Visual layouts | Design canvas https://claude.ai/artifact/NjFqrEgG8cXE95DAFz887j and design system https://claude.ai/artifact/2SgzU1XknQQfG6q9N1fyiN (private claude.ai links; ask the owner for screenshots when a layout matters) |
| API | Backend repo `iamabbar/set-aside` (NestJS + Prisma). Swagger JSON at `/docs-json` when it runs. |
| Build order and done criteria | `docs/setup-plan.md` |
| Architecture (layers, data, errors) | `docs/rules/architecture.md` |
| Clean code (TypeScript, functions, money, tests) | `docs/rules/clean-code.md` |
| Security (token, data, dependencies) | `docs/rules/security.md` |
| Branches, commits, pull requests, review | `docs/rules/pull-requests.md` |

**Read all four rule files before writing code.** The must-follows:
- Imports go one way only: pages → feature components → hooks → `api/` → `client.ts`, with `components/` and `lib/` at the bottom. No deep imports between features.
- No `any`, no `!` on API data, no `enum`, no `console.*`, no `dangerouslySetInnerHTML`. Money is in integer cents through `lib/money.ts`.
- The token lives only behind `lib/auth.ts`. Logout or a 401 clears the token and the whole query cache.
- Small pull requests (≈ 400 lines) using `.github/pull_request_template.md`, green CI, squash merge. Descriptions are clear, simple, short and clean: what changed and why in 1–3 sentences, screenshots for UI, notes only if needed.

If the design and the API disagree, the API wins. Never change the backend from this repo. Adapt the website to it and say so in the pull request.

## Stack

- **Vite + React + TypeScript** (`strict: true`, no `any`, no non-null `!` on API data).
- **React Router** for routes. **TanStack Query** for all server data. Never `fetch` in components.
- **React Aria Components** (`react-aria-components`) for **every interactive element**: Button, TextField, NumberField, ToggleButtonGroup, RadioGroup, Checkbox, Select, Menu, DatePicker, Modal/Dialog (sheets too), Toast. Never hand-roll focus traps, keyboard handling, press handling or popovers.
- **React Hook Form + Zod** for forms. Zod schemas mirror the backend DTOs.
- **openapi-typescript** generates API types from the backend's Swagger into `src/api/schema.d.ts`. Never hand-write API types.
- **date-fns** (and `@date-fns/utc`) for dates, the same as the backend.
- **Plain CSS** with the design-system tokens and class names. No Tailwind, no CSS-in-JS, no UI kit look.
- **Vitest + React Testing Library + MSW** for unit and component tests. **Playwright + @axe-core/playwright** for end-to-end and accessibility tests.
- **oxlint + Prettier** (same as the backend). **GitHub Actions** runs typecheck, lint, test and build on every pull request.

Install the latest stable versions when the project is set up, then keep the versions pinned in `package-lock.json`.

## Commands

```bash
npm run dev          # Vite dev server; proxies /api to http://localhost:3000
npm run build        # typecheck + production build
npm run typecheck    # tsc --noEmit
npm run lint         # oxlint src/ e2e/
npm run format       # prettier --write
npm test             # vitest run (unit + component)
npm run test:e2e     # playwright (phone 390×844 and desktop 1440×900)
npm run api:types    # regenerate src/api/schema.d.ts from http://localhost:3000/docs-json
npm run tokens       # regenerate src/styles/tokens.css from docs/design/system/tokens.json
```

Before every pull request: `npm run typecheck && npm run lint && npm test && npm run build`.

## Folder structure

```
src/
  main.tsx, App.tsx, router.tsx
  styles/          tokens.css (generated from docs/design/system/tokens.json), base.css
  components/      design-system components, one folder each: Button/Button.tsx, Button.css, Button.test.tsx
  features/        one folder per area: auth, home, activity, transactions, bills, debts, income, settings
                   each has pages/, components/, hooks (useX queries/mutations), schemas.ts, *.test.tsx
  api/             client.ts (fetch wrapper), schema.d.ts (generated), queryKeys.ts, endpoints per area
  lib/             money.ts, dates.ts, format.ts, auth.ts (token storage)
  test/            setup.ts, msw handlers, fixtures
e2e/               Playwright specs
docs/              setup-plan.md, rules/, design/ (system + pages), decisions/
```

## Design rules

- Build screens only from `src/components`. They are the design-system components with the **same names and props** as `docs/design/system/index.d.ts`. Class names are ours to choose — they don't need to match `docs/design/system/bundle.css`'s `sa-` prefixed classes, but stay consistent across our own components (e.g. `btn`, `btn--primary`). If a screen needs something new, add it to `src/components` first.
- Only tokens: `var(--teal)`, `var(--space-4)`, `var(--radius-l)`… Never raw hex values, pixel sizes outside tokens, or new colours.
- `teal` = the brand and the main action (one primary button per view). `amber` = money actions and progress (Pay, Cover, Record payment, the payday bar). Red (`danger`) only for errors, late and money owed.
- Status always has a word or sign with its colour (Covered, On track, Short, Paid, Late, +$ / −$).
- Phone (≤ 767px): app bar with ☰ menu, one column, main action pinned at the bottom. No bottom tab bar. Desktop (≥ 1024px): 248px side menu, page header, master–detail where the canvas shows it. Forms are full screen or a sheet on phone, and a modal on desktop.
- Every page has **loading** (skeletons in the content's shape), **empty**, **error** (calm card + Try again) and the **logged-out** handling. Forms show errors after the first submit, under each field, and clear them as the person types. While saving, fields lock and the button says "Saving…".
- Copy: plain, second person, sentence case, verb-first buttons. Money is `$1,234.56` with a real minus `−` and `+` for money in. Dates read like "Sun, Dec 14", "in 5 days", "4 days late". No emoji, no "Oops".

## Accessibility (required)

- Text contrast ≥ 4.5:1 and control borders ≥ 3:1 (the tokens already meet this, so don't override them).
- Tap targets ≥ 44px. Visible focus everywhere (3px teal outline; inputs use their teal border + `shadow-focus`).
- Every input has a visible label. Errors are linked with `aria-describedby`. Icon-only buttons have an `aria-label`.
- Respect `prefers-reduced-motion`.
- Playwright runs axe on every page. A pull request with axe violations is not done.

## API rules

- Base path `/api` (dev proxy → `http://localhost:3000`, which has no CORS). Production URL comes from `VITE_API_URL`.
- Auth: `POST /auth/signup` returns the user with **no token**, so then call `POST /auth/login` → `{ accessToken }` (a 1-day JWT). Send `Authorization: Bearer <token>` on every request. Keep the token in `localStorage` behind `lib/auth.ts`.
- **401** on any request → clear the token, remember the current route, show the "You've been logged out" screen (email filled in), and return to that route after logging in. Keep unsent form values.
- Money fields come back as **strings** (Prisma Decimal). Parse them in `lib/money.ts` to integer cents and do math in cents. Send numbers with at most 2 decimals.
- Dates are date-only (UTC midnight). Send `YYYY-MM-DD`. Display with date-fns in UTC so days never shift.
- Error bodies are Nest's `{ statusCode, message, error }`, and `message` can be an array (validation). Map 409 "still in use" / "already exists" and 400 messages to the copy in the canvas.
- After any write, invalidate the affected queries **and** `['balance']`, so "You can spend" is always current.

### Backend facts to design around

- Names (user, category, income, bill, debt person) are **3–100 characters**. Passwords are 8–72.
- Only `INCOME` and `EXPENSE` can be created by hand, and **expenses require `categoryId`**.
- `GET /transactions` only filters by an exact `?date`. Fetch the list and filter by date range, type and category in the browser. Totals come from `GET /transactions/totals?fromDate&toDate&type&categoryId`.
- `GET /balance` → `{ actual, reserved, debtsOwed, available }`.
- Bills = `/recurring-payments`. `POST /:id/pay { date, note? }` always pays the **full** amount. "Cover $X" = `PATCH { savedAmount }`. `GET /recurring-payments/savings-plan` → `{ totalPerPayday, plans[] }` with `stillNeeded, paydaysLeft, status (COVERED | ON_TRACK | SHORTFALL), perPayday`.
- Debts: list and detail include `paid` and `remaining`. `POST /debts/:id/pay { amount, date, note? }` allows part payments. Overpaying → 400, already paid → 409. Deleting a debt with payments → 409.
- Deleting a category in use → 409. Deleting a bill or income with payments works (the payments stay).
- `PATCH /users/me { name?, startingBalance? }`, where `startingBalance` ≥ 0. Sign up step 2 uses it.
- Next payday is worked out in the browser from the income `payDay` values (1–31; short months use their last day).

## Testing rules

- Every component: a test for its states and keyboard use. Every form: validation, submit, server error. Every page: loading, empty, error and data states, with MSW.
- `lib/money.ts` and `lib/dates.ts` get thorough unit tests: rounding, negatives, `$1,234.56`, short months, UTC edges.
- Playwright: sign up → set balance → add expense → see "You can spend" change, on phone and desktop, plus axe on every page.
- Tests describe behaviour the person sees ("shows Pick a category for this expense"), not implementation details.

## Working rules

- Work on a branch, with one pull request per step in `docs/setup-plan.md`. Never push to `main` directly.
- Conventional commits, the same as the backend: `feat:`, `fix:`, `test:`, `chore:`, `docs:`, `refactor:`.
- A step is done only when its checks in `docs/setup-plan.md` pass and CI is green.
- Don't add dependencies beyond this list without saying why in the pull request.
- Don't change the backend. If the website needs something the API lacks, note it in the pull request under "Backend follow-ups".
