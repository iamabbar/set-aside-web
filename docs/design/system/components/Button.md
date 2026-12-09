# Button

The one way to act. **Primary** (teal) is the main action of a view — use it once per view. **Accent** (amber) is only for money actions: Pay, Cover, Record payment. **Ghost** is the second choice beside a primary ("Create an account", "Keep it"). **Text** is a quiet third ("Skip for now — start at $0"). **Danger** (outline) opens a delete; **danger-solid** is only the final Delete inside a confirm.

- Props: `variant` (`primary` | `accent` | `ghost` | `text` | `danger` | `danger-solid`), `size` (`lg` 54px, full width by default · `md` 44px · `sm` 38px), `icon` (an `Icon` name), `loading`, `href` (renders a link), plus normal button props.
- Labels are verb first, sentence case, and say what happens: "Save expense", "Pay $900.00 now", "Log in and continue". While `loading`, change the label too ("Saving…") and the button locks.
- Big phone actions sit at the bottom of the screen, where thumbs reach.
