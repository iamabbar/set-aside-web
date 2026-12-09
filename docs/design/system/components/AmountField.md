# AmountField

The big centred amount at the top of Add expense and the starting-balance step. The number is the hero of the form.

- Props: `label` (default "Amount"), `error`, `hint`, `currency` (default "$"), `value`/`onChange`.
- Accept "2,840.50" and "2840.5"; strip commas before checking. Max two decimals; more than $0 unless the field allows zero (starting balance).
