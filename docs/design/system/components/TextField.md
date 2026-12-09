# TextField

A labelled 54px input. Label above, never a placeholder instead of a label.

- Props: `label`, `hint`, `error` (string — turns the border red and replaces the hint), `icon` (leading), `prefix` ("$" for money), `action` (`{label, onClick}`, e.g. Show / Hide, "All $120"), `optional` (adds "· optional"), `readOnlyValue` (dashed, with a lock — e.g. the email in Settings), `size="md"` (48px, inside lists), and normal input props.
- Show errors only after the person presses the main button, then clear them as they type. Error text says how to fix it: "That doesn't look like an email — check for typos".
- Money inputs use `inputMode="decimal"`; email uses `type="email"`, `autoCapitalize="off"`.
