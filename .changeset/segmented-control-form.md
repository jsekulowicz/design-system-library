---
'@jsekulowicz/ds-components': minor
---

`ds-segmented-control` now works like a native input inside a form. It sends its `value` under its `name`, supports `required` with the new `error` and `invalid` properties, turns disabled with its fieldset, and a form reset brings back its `value` attribute. Only a value that matches one of its options is sent. A failed submit focuses a segment.
