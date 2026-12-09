# Setup and build plan

Each step is one branch and one pull request. A step is done when everything under **Done when** is true and CI is green. Read `CLAUDE.md` first.

## 0. Project foundation — `chore/setup`

- Vite + React + TypeScript (strict), React Router, TanStack Query, React Aria Components, React Hook Form + Zod, date-fns + @date-fns/utc, openapi-typescript.
- Vitest + React Testing Library + MSW. Playwright + @axe-core/playwright with two projects: phone 390×844 and desktop 1440×900.
- oxlint + Prettier (copy the backend's settings). `.editorconfig`, `.nvmrc`.
- Vite dev proxy `/api` → `http://localhost:3000`, and `VITE_API_URL` for production.
- GitHub Actions: install → typecheck → lint → test → build, on every pull request.
- `npm run api:types` generates `src/api/schema.d.ts` from the running backend's `/docs-json`. Commit the result.

**Done when:** `npm run dev` shows a blank dark page; every script in `CLAUDE.md` runs; CI passes on the pull request.

## 1. Tokens and base styles — `feat/tokens`

- `src/styles/tokens.css` generated from `docs/design/system/tokens.json` (colours, spacing, radius, shadows, sizes, font families) by a small script, plus `base.css` (body, focus outline, reduced motion).
- Inter and Space Grotesk loaded from Google Fonts.

**Done when:** no raw colours or sizes exist outside `tokens.css`; a test checks that the script output matches `tokens.json`.

## 2. Components — `feat/components`

Build all 30 design-system components in `src/components`, with the same names, props and classes as `docs/design/system/` (`index.d.ts`, `bundle.css`, `components/*.md`). Interactive ones wrap React Aria Components:

- **Actions:** Button, IconButton
- **Inputs:** TextField, AmountField (NumberField, currency), TextArea, Segmented (ToggleButtonGroup), ChoiceChips, PaydayPicker (RadioGroup), FilterChip, plus DateField/DatePicker
- **Status:** Chip, ProgressBar, Note, Banner
- **Money:** SpendCard, MoneyMath, Totals
- **Lists:** Section, ListRow, IconTile, Avatar
- **Feedback:** EmptyState, Skeleton, Toast (React Aria toast queue)
- **Overlays:** Sheet, Modal, ConfirmDialog (React Aria Modal/Dialog)
- **Navigation:** Logo, AppBar, SideNav, Icon
- A `/dev/components` route (dev only) shows them all, like the design system's previews.

**Done when:** each component has tests for its states and keyboard use; axe passes on `/dev/components`; it matches the design-system previews.

## 3. API client and auth — `feat/auth`

- `api/client.ts`: base URL, Bearer token, JSON, Nest error parsing, 401 handling. `lib/money.ts` (strings ↔ cents, formatting) and `lib/dates.ts`, with full unit tests.
- Pages: Log in, Sign up (2 steps: signup → login → `PATCH /users/me { startingBalance }`), You've been logged out, Page not found (404, rolling coin). An app shell with the phone menu and the desktop side menu. Protected routes.

**Done when:** you can sign up, log out and log back in against the real backend; an expired token shows the logged-out screen and returns you to the same page; e2e covers it on phone and desktop.

## 4. Home — `feat/home`

`GET /balance`, `/users/me`, `/recurring-payments/savings-plan`, `/transactions`, `/debts`, `/income`. SpendCard with the math, per-day amount, payday bar, one "do this now" card, bills coming up, recent activity, debts (desktop). States: loading, new user (setup steps), over budget, error.

**Done when:** the numbers match `GET /balance` exactly; every state on the canvas is covered by tests.

## 5. Activity + Add/edit — `feat/activity`

List grouped by day (phone) or a table (desktop); filters for date range, type and category in the browser; totals from `/transactions/totals`. Add/edit form: Expense or Income, category required for expenses, inline new category, live "you can spend after", toast with Undo, delete confirm.

**Done when:** creating, editing and deleting updates the list, totals and balance without a reload; validation matches the backend rules.

## 6. Bills + savings plan — `feat/bills`

List with status, detail, pay (full amount only), "Cover $X" (`PATCH savedAmount`), add/edit/delete form, savings plan (total per payday + per bill).

## 7. Debts — `feat/debts`

Tabs (you owe, owed to you, paid off), detail, record payment (part payments, all-remaining shortcut, overpay error), add/edit/delete (409 when payments exist).

## 8. Income — `feat/income`

List with next payday, form with the 1–31 payday picker (29–31 note), delete.

## 9. Settings — `feat/settings`

Name edited inline (3+ characters), read-only email, starting balance sheet (≥ $0, shows the effect), categories: add, rename inline, delete (409 when in use).

## 10. Polish — `chore/polish`

Run the full e2e + axe suite on both sizes, check performance (Lighthouse ≥ 90 on Home), check every page against the canvas, and write a README with setup instructions.
