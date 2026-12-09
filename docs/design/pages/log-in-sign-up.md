# Log in & Sign up

## Rules

- Dark only: background #0A0F0E, text #EDF3F1, teal #2DD4BF for actions, amber #FBBF24 for the money bar. All text 4.5:1+, input borders 3:1+.
- Phone: logo on top, title, form, main button at the bottom where thumbs reach. Desktop: brand + example 'You can spend' card on the left, form on the right.
- Log in: email + password, one 'Log in' button. 'Create an account' is a full outline button, not a tiny link.
- Sign up is 2 steps: (1) name (3+ characters), email, password (8–72) → Continue. Nothing is saved yet. (2) 'How much is in your account today?' ($0 or more). Finish = POST /auth/signup → POST /auth/login → PATCH /users/me { startingBalance } → Finish, or 'Skip for now — start at $0'. Back keeps what you typed.
- Password: Show / Hide. Sign up shows '- At least 8 characters', which turns green ✓ when met (red only after pressing Continue).
- Errors appear after pressing the button, then clear as you type.
- Wrong email or password: one red banner (never say which), email kept, password cleared.
- Email already used: back to step 1, message under email + 'Log in instead'.
- Submitting: fields lock, spinner + 'Logging in…' / 'Creating your account…'.
- After sign up → set up payday. After log in → Home.
- Not in the API yet: 'Forgot password?'.

Prototype tip: password 'wrong' fails log in; email taken@example.com fails sign up.

## Frames on the canvas

**Phone (390 wide):** Log in · phone; Sign up · phone; Log in · wrong email or password; Log in · missing info; Log in · logging in; Sign up · missing / invalid info; Sign up · email already used; Sign up · step 2 · starting balance; Sign up · creating account

**Desktop (1440 × 900):** Log in · desktop; Sign up · desktop; Log in · wrong email or password · desktop; Sign up · missing / invalid info · desktop; Sign up · step 2 · desktop
