## What and why

<!-- One or two sentences. Link the setup-plan step or issue. -->

## Screenshots

| Phone (390) | Desktop (1440) |
|---|---|
|  |  |

<!-- Include the loading, empty and error states for new pages. -->

## How it was tested

- [ ] Unit / component tests added or updated
- [ ] E2E + axe on phone and desktop
- [ ] Tried against the real backend

## Checklist

- [ ] Matches the design canvas (layout, copy, every state)
- [ ] Follows the API rules in `CLAUDE.md` (limits, required fields, error mapping)
- [ ] Architecture: no deep cross-feature imports, no fetching in components
- [ ] Clean code: no `any` or `!`, money in cents, no magic values, no `console.*`
- [ ] Security: no tokens or personal data logged or stored, cache cleared on logout
- [ ] Accessibility: labels, focus, keyboard, 44px targets, axe clean
- [ ] `npm run typecheck && npm run lint && npm test && npm run build` pass
- [ ] No new dependency, or its reason is below

## Backend follow-ups

<!-- Anything the website needs that the API doesn't have yet. "None" if nothing. -->
