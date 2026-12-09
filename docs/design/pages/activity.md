# Activity

## Rules

- Your transactions, newest first. Phone groups them by day with a day total; desktop is a table you can sort by date.
- Filters match the API: date range (this month, last month, last 3 months, pick dates), type (expenses, income, bills, debts) and category.
- Totals under the filters always match what's in the list: money in, money out, net.
- Phone: "Filter" opens a bottom sheet. The button says how many results you'll get. Active filters show as teal chips with ✕ to remove.
- Desktop: dropdowns in a row + "Clear filters". Edit / delete icons show on the row you hover.
- Type tags: Expense (grey), Income (green), Bill (blue), Debt (red).
- Tap a row → edit it (same form as Add).
- Empty: "Nothing here yet". Filters with no match: say which filter, offer "Clear filters".
- Long names cut with "…". The API returns the whole list (no paging), so render it all and filter in the browser.

## Frames on the canvas

**Phone (390 wide):** Activity · phone; Activity · filter sheet; Activity · filtered (Food); Activity · loading; Activity · nothing yet; Activity · no results; Activity · could not load

**Desktop (1440 × 900):** Activity · desktop; Activity · filtered · desktop; Activity · no results · desktop; Activity · loading · desktop
