# Settings

## Rules

- Profile: name is edited right in the field. Change it and "Save" + ✕ (undo) appear next to it. Name must be 3–100 characters ("Mo" is too short). Email is shown read-only (it's how you log in; no endpoint to change it).
- Starting balance: editable in a small sheet. It shows how "you can spend" will change before you save ("$2,108.50 → $2,208.50"). It can be $0 but not negative (the API rejects it).
- Categories live here (no separate page): rename inline, add inline, delete with a check.
   - Names are 3+ characters and unique, not case-sensitive ("food" = "Food").
   - A category in use can't be deleted (API 409): we say how many expenses use it and link to them. Renaming is offered instead.
- Each row says "Used by 12 items" so you know before you try.
- No log out here — it's in the menu (phone ☰) and the side menu (desktop).
- Dark only for now — no theme switch until a light theme is designed.

## Frames on the canvas

**Phone (390 wide):** Settings · phone; Settings · editing name; Settings · name missing; Settings · starting balance; Categories · add; Categories · name taken; Categories · rename; Categories · delete; Categories · in use; Settings · saved toast; Settings · loading; Settings · could not load; Settings · name too short

**Desktop (1440 × 900):** Settings · desktop; Starting balance · desktop; Category in use · desktop; Rename category · desktop
