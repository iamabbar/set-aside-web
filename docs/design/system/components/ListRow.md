# ListRow

One item in a list: icon or avatar, title, sub-line, optional thin progress, and an amount or chip at the end.

- Props: `icon` + `iconTone` or `leading` (any node, e.g. `Avatar`), `title`, `subtitle`, `progress` (`{value, max, tone}`), `amount` (signed number: + green for money in, − plain for money out), `trailing` (a `Chip`), `href`/`onClick` (makes the whole row tappable), `selected` (desktop master–detail).
- Titles and sub-lines cut with "…" — never wrap.
