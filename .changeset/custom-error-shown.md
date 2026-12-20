---
'@jsekulowicz/ds-core': patch
---

A form control with a custom error from `setCustomValidity()` now shows its error state once a submit fails, and hides it again once the custom error is cleared. Before, the custom error blocked the submit while the control still looked valid.
