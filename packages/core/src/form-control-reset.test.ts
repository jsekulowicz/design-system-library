import { describe, expect, it } from 'vitest';
import { LitElement } from 'lit';
import { FormControlMixin } from './form-control.js';

class ResettableControl extends FormControlMixin(LitElement) {
  static override properties = { invalid: { type: Boolean } };

  declare invalid: boolean;

  constructor() {
    super();
    this.invalid = false;
  }

  override syncValidity(): void {
    const next = this.resolveInvalid(this.invalid, !this.value);
    if (next !== null) {
      this.invalid = next;
    }
  }
}
customElements.define('resettable-form-control', ResettableControl);

function mount(markup: string): ResettableControl {
  document.body.innerHTML = markup;
  return document.querySelector<ResettableControl>('resettable-form-control')!;
}

describe('a FormControlMixin control', () => {
  it('starts from its value attribute and submits it', () => {
    const el = mount('<resettable-form-control name="city" value="Oslo"></resettable-form-control>');

    expect(el.value).toBe('Oslo');
    expect(el.submittedValue).toBe('Oslo');
  });

  it('goes back to its value attribute when the form resets', () => {
    const el = mount('<resettable-form-control name="city" value="Oslo"></resettable-form-control>');
    el.value = 'Bergen';

    el.formResetCallback();

    expect(el.value).toBe('Oslo');
    expect(el.submittedValue).toBe('Oslo');
  });

  it('reports what it submits apart from its value', () => {
    const el = mount('<resettable-form-control name="city"></resettable-form-control>');
    el.value = 'Oslo';

    el.setSubmittedValue(null);

    expect(el.value).toBe('Oslo');
    expect(el.submittedValue).toBeNull();
  });

  it('hides the error it showed itself when the form resets', () => {
    const el = mount('<resettable-form-control name="city"></resettable-form-control>');
    el.showValidity();
    expect(el.invalid).toBe(true);

    el.formResetCallback();

    expect(el.invalid).toBe(false);
  });

  it('keeps an error its consumer set when the form resets', () => {
    const el = mount('<resettable-form-control name="city"></resettable-form-control>');
    el.invalid = true;

    el.formResetCallback();

    expect(el.invalid).toBe(true);
  });
});
