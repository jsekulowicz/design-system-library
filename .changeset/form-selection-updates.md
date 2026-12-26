---
'@jsekulowicz/ds-components': patch
---

A required checkbox group shows its error when its only checked box is disabled. A checked radio that changes groups replaces the previous selection.

A segmented control skips disabled choices when submitting and focusing the selection. A chosen option that is disabled still looks selected, as a native radio does. Both multiple selects restore their form entries as soon as the form resets.

Checking the same invalid fields twice in a row now produces two `ds-invalid` events.
