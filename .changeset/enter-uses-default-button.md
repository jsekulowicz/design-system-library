---
'@jsekulowicz/ds-core': patch
---

Pressing Enter in a form control now submits the form through its first submit button, as a native field does: the form sends that button's `name` and `value`, and nothing is submitted while the button is disabled. Before, Enter submitted the form without the button, even when the button was disabled.
