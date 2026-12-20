---
'@jsekulowicz/ds-tokens': minor
---

Darken three light theme colors so text on them meets the WCAG AA contrast minimum of 4.5:1:

- `cobalt-500`, the default `accent`: `#4A72CC` to `#456ECB`. Text on primary buttons and selected segments was 4.33:1.
- `warning-500`, the `warning` color: `#A6620B` to `#9F5E0B`. Text on warning badges was 4.25:1.
- `ink-400`, the `fg-muted` color: `#6B6B6E` to `#69696C`. Placeholder text in invalid fields was 4.47:1.

The changes are small, but screenshots of your pages may differ slightly.
