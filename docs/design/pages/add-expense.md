# Add / edit expense

## Rules

- Phone: full screen. Desktop: a modal over the page you were on.
- Expense / Income switch on top. Bills and debt payments are added from their own "Pay" buttons, not here.
- Required: amount (> $0, max 2 decimals) and a name of 3+ characters.
- Category is REQUIRED for an expense (the API rejects one without) and optional for income. Error: "Pick a category for this expense".
- Date defaults to today; note is optional (max 255).
- Live preview: "You can spend after this: $2,108.50 → $2,044.30". If it goes below $0 it turns amber and says by how much — you can still save.
- "+ New" category opens an inline field right there. 3+ characters, no duplicates (not case-sensitive).
- Errors show after pressing Save, then clear as you type.
- Saving: fields lock, button shows "Saving…". Then back to the list with a toast + Undo.
- Edit: same form, "Save changes" + a red Delete. Delete asks first and says what happens to your number.

## Frames on the canvas

**Phone (390 wide):** Add expense · phone; Add · filled in; Add · missing info; Add · new category inline; Add · goes over budget; Add · income; Edit expense; Edit · delete confirm; Add · saved toast

**Desktop (1440 × 900):** Add expense · desktop; Add · missing info · desktop; Edit · delete confirm · desktop
