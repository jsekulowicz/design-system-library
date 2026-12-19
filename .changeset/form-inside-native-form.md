---
'@jsekulowicz/ds-components': minor
---

Breaking: place `ds-form` inside a native `<form>`. Before, `ds-form` rendered its own `<form>` in its shadow root and copied the browser's form behavior by hand:

```html
<ds-form title="Account" action="/save" method="post">...</ds-form>
```

Now the `<form>` goes around it, and its `action`, `method` and `novalidate` move to the `<form>`:

```html
<form action="/save" method="post">
  <ds-form title="Account">...</ds-form>
</form>
```

The browser now validates, resets and submits the fields itself, so a form with `ds-form` behaves like a native form: reset also restores native inputs, Enter in a text field submits, `novalidate` shows no errors, disabled controls and disabled options are left out, and a custom control can submit entries under its own keys. `ds-submit` carries the browser's own `FormData`, so empty fields are included as empty strings, and elements that are not form controls are no longer submitted. A `ds-radio-group` or `ds-checkbox-group` with a `name` no longer blocks the submit, and its value is no longer added twice. The `form` CSS part is removed.
