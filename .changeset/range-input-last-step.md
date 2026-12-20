---
'@jsekulowicz/ds-components': patch
---

When `max` does not fall on a step, `ds-range-input` now moves a value above the last step down to that step, as a native range input does. Before, a range input with `max="10"`, `step="3"` and `value="18"` showed 9 but submitted 10.
