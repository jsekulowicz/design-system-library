---
'@jsekulowicz/ds-tokens': minor
'@jsekulowicz/ds-components': patch
---

New color tokens for text in a status color: `--ds-color-accent-text`, `--ds-color-success-text`, `--ds-color-warning-text` and `--ds-color-danger-text` for text on the page background or on the matching tint, and `--ds-color-success-fg`, `--ds-color-warning-fg` and `--ds-color-danger-fg` for text on a solid status fill. The text tokens also color the borders that show a state, such as an invalid field or a notice. The dark theme gives the text tokens lighter values, so badges, links, the current nav item, required marks and field messages now meet 4.5:1 contrast in the dark theme, and state borders meet 3:1. The light theme looks the same, except that warning text is a little darker so it meets 4.5:1 on the subtle background. The dark `--ds-color-fg-subtle` is a little lighter, for the same reason. In the dark theme, success and danger buttons use lighter colors so their labels stay readable on outlined and ghost buttons. Solid buttons use the same colors with dark labels.

If your theme overrides the accent or status colors, also override the matching `-text` tokens.
