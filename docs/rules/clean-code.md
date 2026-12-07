# Clean code

## TypeScript

- `strict` on, plus `noUncheckedIndexedAccess`, `noImplicitOverride` and `exactOptionalPropertyTypes`.
- No `any`. Use `unknown` and narrow it. No `as` casts except on generated API types after validation, and never `as any`.
- No non-null `!` on data from the API or the URL. Handle the missing case.
- Prefer `type` unions and discriminated unions for states (`{ status: 'loading' } | { status: 'error', error } | …`) over loose booleans like `isLoading && !isError`.
- Exported functions have explicit return types. Small internal ones can infer.
- `enum` is not allowed. Use `as const` objects or string unions, matching the API's values (`'COVERED' | 'ON_TRACK' | 'SHORTFALL'`).

## Functions and components

- Small and single-purpose. If you need "and" to describe it, split it.
- Early returns over nested `if`s. A maximum of 3 levels of nesting.
- Pure where possible: money, dates and formatting functions take inputs and return outputs, with no side effects.
- No magic numbers or strings. Name them (`const MIN_NAME_LENGTH = 3`), and keep backend limits in `features/<area>/schemas.ts` next to the Zod schema.
- Components render, and hooks hold logic. Put derived values in `useMemo` only when they're measurably expensive; otherwise compute them inline.
- No `useEffect` to sync state that can be derived, or to fetch data (that's TanStack Query). Effects are only for real side effects (focus, subscriptions).

## Money and dates

- All money math is in integer cents through `lib/money.ts`. Never use floats for money, and never call `toFixed` outside `lib/money.ts`.
- All date math goes through `lib/dates.ts` (UTC, date-only). Never `new Date('2026-12-07')` in a component.
- Formatting (`$1,234.56`, `−$12.00`, `Sun, Dec 14`, `in 5 days`) lives in `lib/format.ts`. Components never build these strings themselves.

## Readability

- Names say what something is in the person's language: `availableCents`, `daysToPayday`, `isShort`. Not `data2`, `val`, `tmp` or `flag`.
- Booleans read as questions: `isPaid`, `hasPayday`, `canDelete`.
- Comments explain **why**, not what. Delete commented-out code, since git remembers it.
- No dead code, unused exports or `console.log`. Lint fails on them.
- Copy strings that appear in more than one place live in one module per feature (`features/bills/copy.ts`).

## Formatting and lint

- Prettier formats, so there are no style debates in review. oxlint errors fail CI, and warnings are fixed before merge.
- Imports in order: external packages, `@/` absolute imports, relative imports. Use the `@/` alias for anything outside the current feature.

## Tests

- Test behaviour, not implementation: query by role and label (`getByRole('button', { name: 'Pay $900.00' })`), never by class or test id unless there is no accessible handle.
- One behaviour per test, named as a sentence: `it('shows "Use at least 3 characters" for a 2-letter name')`.
- No snapshot tests of whole pages. Test what the person sees and does.
- MSW handlers live in `src/test/handlers/` per area, with fixtures that use the canvas's sample data.
- Bug fixes start with a failing test.
