---
'@jsekulowicz/ds-core': minor
'@jsekulowicz/ds-components': patch
---

When a form resets a `ds-select` or `ds-segmented-control` whose `value` attribute matches no option, the control now keeps sending nothing. Before, the reset made it send that value. `FormControlMixin` controls get a `buildSubmittedValue()` method that returns the entry the form gets for the current `value`. Override it when a control sends only some values, or sends them in another form.
