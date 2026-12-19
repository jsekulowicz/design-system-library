---
'@jsekulowicz/ds-core': patch
'@jsekulowicz/ds-components': patch
---

Form controls now take their starting value from the `value` attribute. Before, `ds-text-field`, `ds-text-area`, `ds-select`, `ds-searchable-select` and `ds-color-picker` ignored it. When the form resets, a control goes back to that value and hides an error it showed on its own, such as the one a failed submit shows.
