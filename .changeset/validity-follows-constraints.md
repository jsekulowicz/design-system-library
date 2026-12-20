---
'@jsekulowicz/ds-core': patch
'@jsekulowicz/ds-components': patch
---

Form controls now check their validity again when `disabled`, `readonly`, `type`, `pattern`, `min-length`, `max-length`, `min`, `max` or `step` changes, also when a fieldset enables them. Before, a required, empty text field that started disabled let the form submit once it was enabled, and a `pattern` set later was not checked.
