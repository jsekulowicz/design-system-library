---
'@jsekulowicz/ds-components': patch
---

`ds-checkbox` and `ds-radio` go back to their starting checked state when the form resets, and submit their value again. Before, a reset left them visibly checked but removed their value from the form data. A required radio with nothing checked in its group now blocks the form submit. Checking a `ds-radio` from code unchecks the other radios with the same name. In a required `ds-checkbox-group`, one checked box is now enough.
