# ConfirmDialog

Asks before something that can't be undone, and says what happens to the person's money.

- Props: `title` ('Delete "Groceries"?'), children (the consequence: "$64.20 goes back to what you can spend. This can't be undone."), `confirmLabel`, `cancelLabel` ("Keep it"), `onConfirm`, `onCancel`, `layout` (`sheet` phone · `modal` desktop), `blocked` + `secondaryLabel`/`secondaryHref` (the API refused with 409: explain why and link to what blocks it).
