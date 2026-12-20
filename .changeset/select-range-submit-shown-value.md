---
'@jsekulowicz/ds-components': patch
---

`ds-select` submits only values that match one of its options, as a native select does, so a required select whose value matches no option blocks the submit. Its form data is also up to date when `ds-change` fires, and so is the form data of `ds-searchable-select`. `ds-range-input` now submits the value it shows, so a `value` above `max` or below `min` is submitted as `max` or `min`.
