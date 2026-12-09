# SpendCard

The heart of Set Aside: "You can spend" — one big number, the per-day hint, the payday bar and the math that makes it, always visible.

- Props: `available`, `actual`, `reserved`, `owed` (straight from GET /balance), `perDay` (available ÷ days to payday; omit when no payday is set), `payday` (`{passed, total, lastLabel, nextLabel}`), `size` (`phone` | `desktop`).
- Negative `available` turns the number and bar red and the sub-line says "You're $100 over".
- Only one per screen, always first. No other number on the page may be bigger.
