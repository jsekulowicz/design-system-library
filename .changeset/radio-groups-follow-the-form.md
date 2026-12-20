---
'@jsekulowicz/ds-components': patch
---

`ds-radio` now finds the other radios of its group across the whole document, so a radio placed outside a form and linked to it with `form="..."` fills a required group inside that form. A radio that gets another `name` now makes its old group check its validity again. `ds-radio-group` now takes the value of a radio checked from code and moves the keyboard tab stop to it.
