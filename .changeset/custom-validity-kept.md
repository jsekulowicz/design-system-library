---
'@jsekulowicz/ds-core': patch
'@jsekulowicz/ds-components': patch
---

An error set with `setCustomValidity()` now stays until you clear it with `setCustomValidity('')`. Before, the first failed submit replaced it with the control's own validity, so a second submit went through.
