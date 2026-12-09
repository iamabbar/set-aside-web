# Design

A copy of the design so it can be read from the repo. The live versions are the design canvas and the design system artifacts linked in `CLAUDE.md`. If they change, update this folder in the same pull request.

- `system/`: the design system.
  - `README.md`: brand guide and usage rules.
  - `tokens.json`: colours, type, spacing, radius, shadows, sizes.
  - `bundle.css`: every component class.
  - `index.d.ts`: every component's props.
  - `components/<Name>.md`: guidelines per component.
  - `bundle.js`: a reference implementation, never imported.
- `pages/`: one file per canvas tab, with its rules and the list of frames (states) drawn for it.

For exact layouts, ask the repo owner for screenshots of the canvas frames.
