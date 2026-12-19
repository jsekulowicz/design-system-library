---
'@jsekulowicz/ds-components': patch
---

A required `ds-radio-group` with nothing selected now shows its invalid state and its `error` message when it blocks a submit, in a plain `<form>` and in `ds-form`. Choosing a radio or resetting the form hides the error again. A reset leaves an `invalid` you set yourself in place.
