# Security

Set Aside shows people's money. Treat every screen and every request as private.

## Authentication and session

- The access token is stored only through `lib/auth.ts`. No other module reads `localStorage` directly.
- Never put the token in a URL, a log, an error message, analytics or a React Query key.
- On logout, or on a 401: clear the token **and** the whole TanStack Query cache (`queryClient.clear()`), so the next person on the device sees nothing.
- Protected routes render nothing private until the session is known. There is no flash of the previous user's data.
- Passwords: `type="password"`, `autoComplete="current-password"` or `"new-password"`, never stored, never logged, and never sent anywhere but `POST /auth/*`. The Show/Hide toggle doesn't change what is sent.
- Login errors never say which of the email or password was wrong ("That email and password don't match").

## Data handling

- Never log API responses, amounts, names or emails to the console in production code. Lint blocks `console.*`.
- No third-party scripts, trackers or analytics without a written decision in `docs/decisions/`.
- No user data in `localStorage` or `sessionStorage` except the token and harmless UI preferences (for example, the last Activity filter). Clear both on logout.
- Form drafts kept across a logged-out event live in memory only, never in storage.

## Rendering

- Never use `dangerouslySetInnerHTML`. React escapes everything else, so keep it that way.
- Never build URLs from user input without `encodeURIComponent`. Route params are validated (UUID format) before use.
- Links to outside the app use `rel="noopener noreferrer"`, though there should be none.

## Requests

- All requests go through `api/client.ts`: one base URL, one place for headers, no credentials sent to any other origin.
- Validate input on the client with Zod for a better experience, but never trust it: the backend is the authority, and the UI must handle its 400s.
- Every request uses a timeout and an `AbortSignal` (TanStack Query passes one) so pages don't hang.

## Build and dependencies

- Secrets never go in the repo. The front end has no secrets, so `VITE_*` variables are public by definition and must not hold anything private. `.env*` files are git-ignored except `.env.example`.
- Lock dependencies with `package-lock.json` and install with `npm ci` in CI.
- `npm audit --audit-level=high` runs in CI and fails on high or critical issues. Dependabot (or Renovate) opens weekly update pull requests.
- New dependencies need a reason in the pull request: what it does, why we can't do it with what we have, its maintenance status and its size.
- The production build sets a Content Security Policy at the host: `default-src 'self'`, plus the API origin in `connect-src` and Google Fonts in `style-src`/`font-src`. No `unsafe-inline` scripts.

## Reporting

If you find a security problem, don't open a public issue. Tell the repo owner directly and fix it on a private branch.
