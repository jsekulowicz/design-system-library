import { defineCustomElement } from '../../../registration.js';
import { DsSelectOption } from '../select-option.js';

defineCustomElement('ds-select-option', DsSelectOption);

declare global {
  interface HTMLElementTagNameMap {
    'ds-select-option': DsSelectOption;
  }
}
