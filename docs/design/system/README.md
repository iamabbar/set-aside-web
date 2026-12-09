Set Aside is a calm personal budgeting website that answers one question every time you open it: **how much can I actually spend?** It is dark only, mobile first, and the same features work on phone and desktop. Build every screen from these tokens and components; never paste raw colours or sizes.

## Principles

- **One honest number.** Every page leads with the number that matters (`SpendCard` on Home, the saved amount on a bill, what's left on a debt). Nothing else on the page is bigger.
- **Show the math.** A number is never shown without how it was made (`MoneyMath`, `Note`). "In your account − set aside for bills − you owe = free to spend."
- **Guide, don't alarm.** One "do this now" card at most, in amber. Red is for errors, late and money you owe — not for spending.
- **Say what happens to the money** before every save, pay and delete ("You can spend after this: $2,108.50 → $2,044.30").

## Voice

- Plain, short, second person: "You can spend", "You owe Omar", "Your money is fine."
- Sentence case everywhere, including buttons. Verb first on buttons: "Save expense", "Pay Omar back", "Take me home".
- Money is always `$1,234.56`, with a real minus sign `−` and a `+` for money in. Dates read like people say them: "Sun, Dec 14", "in 5 days", "4 days late".
- Errors say how to fix it: "That doesn't look like an email — check for typos". Never blame, never "Oops", no exclamation marks except a welcome ("You're in, Mohammad!"). No emoji.

## Colour

- Dark only. Page `bg`, cards and lists `surface`, hover/selected `surface-raised`, icon tiles and skeletons `surface-high`, input wells `field`.
- Text: `ink` for content, `ink-2` for labels and sub-lines, `ink-3` for hints and dates only. Every text token is 4.5:1 or more on every surface it sits on.
- `teal` is the brand and the main action (one primary `Button` per view, links, focus, selected). Text on teal is `on-teal`, never white.
- `amber` is for money actions and progress (Pay, Cover, Record payment, the payday bar, "Short"). Text on amber is `on-amber`.
- Status always has a word or sign with its colour: `positive` money in, Covered, Paid · `info` On track · `amber` Short · `danger` errors, late, you owe. Each has a `-soft` tint for chips, notes and tiles.
- Control borders are `edge` (3:1+ so people can find them). `line` is for decorative dividers only.
- Focus: inputs get a 2px `teal` border plus `shadow-focus`; everything else gets a solid 3px `teal` outline 2px outside the element.

## Type

- Two families: `display` (Space Grotesk) for money and titles, `sans` (Inter) for everything else. Both load from Google Fonts.
- Money uses `money-xl` (64, desktop Home), `money-l` (56, phone Home and the amount input) or `money-m` (44, detail pages) with tabular figures.
- Titles: `title-l` for auth and empty states, `title-m` desktop page titles, `title-s` app bar, sheets and modals.
- Text: `body` 15px default, `body-strong` row titles, `label` for field labels and chips, `caption` sub-lines, `overline` section headers in uppercase, `button`.

## Space, shape and layout

- Spacing steps `space-1` 4 → `space-12` 48. Phone gutter `space-4`, desktop gutter `space-12`; fields in a form `space-5` apart; card padding `space-6`.
- Radii: `radius-l` (14) for inputs, buttons, notes; `radius-xl` (18) lists; `radius-2xl` (24) the big card, sheets, modals; `radius-full` chips and bars.
- Controls are `control-l` 54px (inputs, big buttons), `control-m` 44px (medium buttons, icon buttons, menu items — the minimum tap target), `control-s` 38px (small buttons, filter chips).
- Phone (390): `AppBar` on top with ☰, content in one column, the main action pinned at the bottom. No bottom tab bar.
- Desktop (1440): `SideNav` 248px on the left, a page header, then content. Lists with detail use master–detail: list left, selected item right. Forms open as a `Modal` over the page.
- Shadows only on things that float: `shadow-pop` modals, `shadow-toast` toasts. Cards use a `line` border, not a shadow.

## States every screen has

- **Loading:** `Skeleton` in the shape of the content, never a full-page spinner.
- **Empty:** `EmptyState` with one sentence and the action that fills it. Filters with no match say which filter and offer "Clear filters".
- **Error:** a calm card: "We couldn't load your bills. Check your connection and try again. Nothing you saved is lost." + Try again.
- **Forms:** errors appear after the first submit, under each field, and clear as you type. Server errors go in a `Banner`. While saving, fields lock and the button says "Saving…".
- **After saving:** `Toast` with Undo where possible. **Deleting:** `ConfirmDialog` saying what happens to the money; if the API refuses (409), explain why and link to what blocks it.
- **Logged out (token expired):** keep the page, show "You've been logged out" with the email filled in, return to the same page after.

## Iconography

- 24px stroke icons, 2px lines, round caps, drawn for Set Aside (`Icon`, see `Icon.names`). They take the colour of the text around them.
- Icons support words. An icon-only control is an `IconButton` with a `label`.
- The logo is a teal tile with three bars, the last one amber (`Logo`). It is drawn in CSS, there are no image files.

## Using the components

In this repo the design system lives in `docs/design/system/`: `tokens.json`, `bundle.css` (every class), `index.d.ts` (every prop) and `components/<Name>.md` (when and how to use each one). `bundle.js` is a **reference implementation only**: read it for structure and behaviour, never import it. Rebuild each component in `src/components/<Name>/` as a `.tsx` file with the same name, props and class names, with interactive parts on React Aria Components, and generate `src/styles/tokens.css` from `tokens.json`.
