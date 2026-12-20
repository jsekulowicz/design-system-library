---
'@jsekulowicz/ds-components': patch
---

`ds-form` now emits `ds-invalid` once when a native submit button is clicked while several fields are invalid. Before, it emitted the event once per invalid field. Its documentation now says that `ds-invalid` also fires when code calls `checkValidity()` or `reportValidity()` on the form, as the native `invalid` event does.
