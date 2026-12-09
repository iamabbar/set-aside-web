# Debts

## Rules

- Two directions: "You owe" (BORROWED) and "Owed to you" (LENT). Tabs split them; paid-off debts move to "Paid off".
- Each row: name, "$80 of $200 paid · due Wed, Dec 3", progress bar, what's left. Late = red "4 days late" tag.
- What each one does to your number (same as the API's balance math):
   - Borrow $200: +$200 in your account, +$200 owed → you can spend the same.
   - Lend $100: −$100 → you can spend $100 less until paid back.
   - You pay back: account −x, owed −x → you can spend the same.
   - They pay you back: +x to what you can spend.
  The form and the payment screen say this in one sentence so nothing is a surprise.
- Record payment: part payments OK. "All $120" fills in what's left. More than what's left = error. Paying it all says "This settles it".
- Person's name 3+ characters. Due date is optional ("No due date").
- Delete: asks first; if payments exist the API refuses (409) and we explain and link to them.

## Frames on the canvas

**Phone (390 wide):** Debts · phone; Debts · owed to you; Debts · paid off; Debts · loading; Debts · none yet; Debts · could not load; Debt · you owe (late); Debt · owed to you; Debt · paid off; Record payment · you pay; Record payment · part; Record payment · too much; Record payment · they pay you; Record payment · settled; Debt form · new; Debt form · I borrowed; Debt form · I lent; Debt form · missing info; Debt · delete confirm; Debt · delete blocked

**Desktop (1440 × 900):** Debts · desktop; Debts · owed to you · desktop; Debts · empty · desktop; Record payment · desktop; Record payment · they pay you · desktop; Record payment · settled · desktop; Debt form · desktop; Debt form · I lent · desktop; Debt · delete blocked · desktop
