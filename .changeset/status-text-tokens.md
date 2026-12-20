---
'@jsekulowicz/ds-tokens': minor
'@jsekulowicz/ds-components': patch
---

New color tokens for text in a status color: `--ds-color-accent-text`, `--ds-color-success-text`, `--ds-color-warning-text` and `--ds-color-danger-text` for text on the page background or on the matching tint, and `--ds-color-success-fg`, `--ds-color-warning-fg` and `--ds-color-danger-fg` for text on a solid status fill. The dark theme gives the text tokens lighter values, so badges, links, the current nav item, required marks, field messages and colored buttons now meet 4.5:1 contrast in the dark theme. The light theme looks the same. The dark `--ds-color-fg-subtle` is a little lighter, for the same reason.

If your theme overrides the accent or status colors, also override the matching `-text` tokens.
