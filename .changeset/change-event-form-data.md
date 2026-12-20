---
'@jsekulowicz/ds-components': patch
---

Radios, checkboxes, radio groups and checkbox groups now update their form data and validity before they fire `ds-change`, so code that reads the form inside the event sees the new value. This also holds for a radio picked with the arrow keys. Other fixes:

- A radio group no longer changes its selection with the arrow keys while a disabled fieldset disables it.
- A required radio group becomes invalid when its checked radio is removed.
- A checked radio submits its new `radio-value` when that changes.
- A checkbox becomes invalid when it turns required while unchecked, and a failed submit now focuses it.
- A radio or checkbox group hides the error it showed after a failed submit once it gets a value from code.
- A required checkbox group now shows its `error` after a failed submit, as a radio group does.
