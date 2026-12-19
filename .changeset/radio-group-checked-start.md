---
'@jsekulowicz/ds-components': patch
---

A `ds-radio-group` without a `value` now takes its starting value from a radio with a `checked` attribute. Before, the group unchecked that radio on its first render. When the form resets, the radio is checked again.
