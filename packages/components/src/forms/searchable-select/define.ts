import { defineCustomElement } from '../../registration.js';
import '../../data-display/icon/define.js';
import { DsSearchableSelect } from './searchable-select.js';
import '../select/option/define.js';

defineCustomElement('ds-searchable-select', DsSearchableSelect);

declare global {
  interface HTMLElementTagNameMap {
    'ds-searchable-select': DsSearchableSelect;
  }
}
