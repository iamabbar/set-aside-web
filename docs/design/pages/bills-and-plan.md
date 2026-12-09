# Bills & savings plan

## Rules

- A bill = a recurring payment: name (3+ characters), amount, repeats every N days/weeks/months/years, next due date, money already set aside.
- Status comes from the API's savings plan: Covered (green) = fully set aside. On track (blue) = there are paydays before it's due. Short (amber) = no payday comes before it's due and it isn't fully set aside.
- Each bill shows "$550 of $900 · due Thu, Jan 1" and a thin bar.
- Short bills get one "Cover $18" button: it moves that money from free-to-spend into the bill's savings (PATCH savedAmount).
- Pay: always the FULL bill (the API has no part payments). The sheet shows where the money comes from — set-aside money first, then free money — and what you can spend after. Date + optional note.
- After paying, the due date moves to the next one and it shows in Activity as a "Bill" payment.
- Savings plan (GET /recurring-payments/savings-plan): one total to put aside each payday, then per bill: still needed, paydays left, and the same amount per payday until it's due. Short bills can't be helped by paydays → "Cover" now. Without income set up, it asks you to add when you get paid.
- Delete: asks first. Past payments stay in Activity; the money set aside goes back to what you can spend. Never blocked.
- Desktop: list on the left, the selected bill on the right.

## Frames on the canvas

**Phone (390 wide):** Bills · phone; Bills · loading; Bills · no bills yet; Bills · could not load; Savings plan · phone; Plan · no income yet; Bill detail · on track; Bill · short; Bill · covered; Pay bill (full amount); Pay · paid; Bill form · new; Bill form · filled in; Bill form · missing info; Bill form · edit; Bill · delete confirm

**Desktop (1440 × 900):** Bills · desktop; Bills · short bill selected · desktop; Bills · empty · desktop; Pay bill · desktop; Pay · paid · desktop; Bill form · desktop; Bill form · missing info · desktop; Savings plan · desktop; Plan · no income yet · desktop
