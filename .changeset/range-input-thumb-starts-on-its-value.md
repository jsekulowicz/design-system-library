---
'@jsekulowicz/ds-components': patch
---

A `ds-range-input` whose scale runs past the browser default of 0 to 100, such as `max="500"` or a negative `min`, now draws each thumb on its value from the first render. Before, the browser clamped the thumb to 0 to 100 before `min` and `max` arrived, so the thumb started in the wrong place, and in `range` mode both thumbs could sit on top of each other, making a drag move the wrong end.
