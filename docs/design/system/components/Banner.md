# Banner

A message about the whole form, shown at its top: a server error after submit ("That email and password don't match"), or a success with a next step.

- Props: `tone` (`error` default · `success`), children.
- Field problems go under their field (`TextField` `error`), not in a banner. Never say which of email or password was wrong.
