# Branches, commits and pull requests

## Branches

- `main` is always deployable. Nobody pushes to it directly: everything comes through a pull request. Turn on branch protection in GitHub: require a pull request, require CI to pass, no force pushes.
- Branch names: `<type>/<short-topic>`, such as `feat/bills-pay`, `fix/home-negative-balance`, `chore/setup`, `docs/rules`.
- One branch = one step of `docs/setup-plan.md`, or one fix. Keep it short-lived and rebase on `main` before merging.

## Commits

- Conventional commits, the same as the backend: `feat:`, `fix:`, `test:`, `refactor:`, `chore:`, `docs:`, `style:`, `perf:`.
- The subject is imperative and ≤ 72 characters: `feat: pay a bill from its detail page`. The body says why, if it isn't obvious.
- Each commit builds and passes tests on its own where practical. No "wip" or "fix typo" commits in the final history: squash them.

## Pull requests

- **Small.** Aim for under ~400 changed lines (generated files excluded). Split bigger work into stacked pull requests.
- **Title** follows the commit format and says the change in plain words: `feat: pay a bill from its detail page`.
- **The description is clear, simple, short and clean.** It uses the template (`.github/pull_request_template.md`):
  - **What:** 1–3 short sentences, saying what the person will see or what changed, and why.
  - **Screenshots:** phone and desktop, for any UI change.
  - **Notes:** only if needed (a choice the reviewer should know about, a difference from the canvas, a backend follow-up). Bullets, one line each.
  - No file-by-file lists, no restating the diff, no filler ("This PR…", "As discussed…"), no emoji. If it takes more than a screen to read, the pull request is too big.
- **Checks that must be green before review:** typecheck, lint, unit and component tests, build, e2e + axe, and `npm audit`.
- **Draft** until it is ready, then **Ready for review**.
- Merge with **squash**, using the pull request title as the commit.

## Review checklist

A reviewer (person or agent) checks:

1. **Matches the canvas:** layout, copy and every state (loading, empty, error, logged out) on phone and desktop.
2. **Matches the API:** limits, required fields and error mapping as in `CLAUDE.md`.
3. **Architecture:** imports go in the right direction, no deep imports across features, no data fetching in components (`docs/rules/architecture.md`).
4. **Clean code:** types without `any` or `!`, money in cents, no magic values, readable names (`docs/rules/clean-code.md`).
5. **Security:** no tokens or personal data logged or stored, no `dangerouslySetInnerHTML`, the cache is cleared on logout (`docs/rules/security.md`).
6. **Accessibility:** labels, focus, keyboard, 44px targets, axe clean.
7. **Tests:** cover the behaviour added or fixed, and are readable.

Comments use prefixes so the author knows what is blocking: **must:** (blocks merge), **should:** (fix now or open a follow-up), **nit:** (optional).

## Definition of done

- Every item in the template is ticked, CI is green, and the reviewer has approved.
- The canvas and the design system are still the source of truth: if the code had to differ, the pull request says why.
- `docs/setup-plan.md` is updated if the step's scope changed.
