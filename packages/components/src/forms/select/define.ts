import { defineCustomElement } from '../../registration.js';
import '../../data-display/icon/define.js';
import './option/define.js';
import { DsSelect } from './select.js';

defineCustomElement('ds-select', DsSelect);

declare global {
  interface HTMLElementTagNameMap {
    'ds-select': DsSelect;
  }
}
