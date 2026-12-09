# Logged out & page not found

## Rules

- Logged out (session expired): the API's login token lasts 1 day. When any request comes back 401, the app keeps the page you were on, clears the token and shows this screen — not a red error.
- Email is already filled in (read-only); you only type your password. "Not you? Use another account" goes to the normal Log in.
- After logging in, you land back where you were (e.g. Bills), not on Home.
- Desktop hides your numbers (blurred card) until you log in.
- If the token expires while you're filling in a form, what you typed is kept and sent after you log in.
- 404: shown for any link the app doesn't know. Calm wording, says nothing is lost. One button: "Go to Home". The browser's back button and the menu are always there too, so no second button is needed.

## Frames on the canvas

**Phone (390 wide):** Logged out · phone; Logged out · wrong password; Logged out · logging in; Page not found · phone

**Desktop (1440 × 900):** Logged out · desktop; Page not found · desktop
