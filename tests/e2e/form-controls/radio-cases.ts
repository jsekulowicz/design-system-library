import type { FormControlCase } from './form-control-cases.js';

export const RADIO_CASES: FormControlCase[] = [
  {
    title: 'ds-radio inside ds-radio-group',
    filled: `<ds-radio-group label="Field" name="field" value="beta">
      <ds-radio radio-value="alpha">Alpha</ds-radio><ds-radio radio-value="beta">Beta</ds-radio>
    </ds-radio-group>`,
    emptyRequired: `<ds-radio-group label="Field" name="field" error="Fill this in." required>
      <ds-radio radio-value="alpha">Alpha</ds-radio><ds-radio radio-value="beta">Beta</ds-radio>
    </ds-radio-group>`,
    filledEntries: ['beta'],
    changedEntries: ['alpha'],
    changeValue: () => {
      document.querySelector<HTMLElement & { value: string }>('#scope ds-radio-group')!.value = 'alpha';
    },
  },
  {
    title: 'ds-radio checked in its markup',
    filled: `<ds-radio name="field" radio-value="alpha">Alpha</ds-radio>
      <ds-radio name="field" radio-value="beta" checked>Beta</ds-radio>`,
    emptyRequired: `<ds-radio name="field" radio-value="alpha" required>Alpha</ds-radio>
      <ds-radio name="field" radio-value="beta">Beta</ds-radio>`,
    filledEntries: ['beta'],
    changedEntries: ['alpha'],
    changeValue: () => {
      document.querySelector<HTMLElement & { checked: boolean }>('#scope ds-radio[radio-value="alpha"]')!.checked =
        true;
    },
    hasNoErrorState: true,
  },
  {
    title: 'ds-radio checked in its markup inside ds-radio-group',
    filled: `<ds-radio-group label="Field" name="field">
      <ds-radio radio-value="alpha">Alpha</ds-radio><ds-radio radio-value="beta" checked>Beta</ds-radio>
    </ds-radio-group>`,
    emptyRequired: null,
    filledEntries: ['beta'],
    changedEntries: ['alpha'],
    changeValue: () => {
      document.querySelector<HTMLElement & { value: string }>('#scope ds-radio-group')!.value = 'alpha';
    },
  },
];
