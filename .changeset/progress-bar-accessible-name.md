---
'@jsekulowicz/ds-components': patch
---

`ds-progress-bar` now takes its accessible name from the slotted label when no `label` attribute is set. Before, screen readers announced the bar with no name, because the `progressbar` role hides its own content.
