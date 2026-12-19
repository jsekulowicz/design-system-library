---
'@jsekulowicz/ds-core': minor
'@jsekulowicz/ds-components': minor
---

Breaking: `ds-select` and `ds-searchable-select` with `multiple` now submit one form entry for each selected value, like a native `<select multiple>`. If your code splits the submitted string on commas, read the list instead.

```js
// Before
new FormData(form).get('toppings'); // 'cheese,olives'

// After
new FormData(form).getAll('toppings'); // ['cheese', 'olives']
```

A value that holds a comma now stays one entry. The `ds-submit` data of `ds-form` holds the same entries. The `value` property still joins the selected values with commas. `FormControlMixin` controls can now pass a `FormData` to `setSubmittedValue`, and `ds-core` exports its `SubmittedFormValue` type.
