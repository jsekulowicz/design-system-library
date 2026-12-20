---
'@jsekulowicz/ds-components': patch
---

A `ds-range-input` with `range` now sends its two new ends to the form before `ds-input` and `ds-change` fire. Before, a listener that read the form data inside those events got the previous ends.
