---
'@jsekulowicz/ds-core': patch
'@jsekulowicz/ds-components': patch
---

A form control disabled by its fieldset is enabled again when the fieldset is enabled again. Before, the control kept a `disabled` attribute of its own and stayed disabled. Disabled styles now also match the `:disabled` state, so a control disabled by its fieldset looks disabled. Form controls also show their inline error when a plain `<form>` submit finds them invalid.
