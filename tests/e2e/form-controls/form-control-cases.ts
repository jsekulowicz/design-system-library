import { NATIVE_CASES } from './native-cases.js';
import { RADIO_CASES } from './radio-cases.js';

export interface FormControlCase {
  title: string;
  filled: string;
  emptyRequired: string | null;
  filledEntries: string[];
  changedEntries: string[];
  changeValue: () => void;
  hasNoErrorState?: boolean;
}

const OPTIONS = JSON.stringify([
  { value: 'alpha', label: 'Alpha' },
  { value: 'beta', label: 'Beta' },
  { value: 'gamma', label: 'Gamma' },
]);

export const FORM_CONTROL_CASES: FormControlCase[] = [
  {
    title: 'ds-text-field',
    filled: '<ds-text-field label="Field" name="field" value="Ada"></ds-text-field>',
    emptyRequired: '<ds-text-field error="Fill this in." label="Field" name="field" required></ds-text-field>',
    filledEntries: ['Ada'],
    changedEntries: ['Grace'],
    changeValue: () => {
      document.querySelector<HTMLElement & { value: string }>('#scope ds-text-field')!.value = 'Grace';
    },
  },
  {
    title: 'ds-text-area',
    filled: '<ds-text-area label="Field" name="field" value="Ada"></ds-text-area>',
    emptyRequired: '<ds-text-area error="Fill this in." label="Field" name="field" required></ds-text-area>',
    filledEntries: ['Ada'],
    changedEntries: ['Grace'],
    changeValue: () => {
      document.querySelector<HTMLElement & { value: string }>('#scope ds-text-area')!.value = 'Grace';
    },
  },
  {
    title: 'ds-select',
    filled: `<ds-select label="Field" name="field" options='${OPTIONS}' value="beta"></ds-select>`,
    emptyRequired: `<ds-select error="Fill this in." label="Field" name="field" options='${OPTIONS}' required></ds-select>`,
    filledEntries: ['beta'],
    changedEntries: ['gamma'],
    changeValue: () => {
      document.querySelector<HTMLElement & { value: string }>('#scope ds-select')!.value = 'gamma';
    },
  },
  {
    title: 'ds-select with multiple',
    filled: `<ds-select label="Field" name="field" multiple options='${OPTIONS}' values='["alpha","beta","gamma"]'></ds-select>`,
    emptyRequired: `<ds-select error="Fill this in." label="Field" name="field" multiple options='${OPTIONS}' required></ds-select>`,
    filledEntries: ['alpha', 'beta', 'gamma'],
    changedEntries: ['beta', 'gamma'],
    changeValue: () => {
      document.querySelector<HTMLElement & { values: string[] }>('#scope ds-select')!.values = ['beta', 'gamma'];
    },
  },
  {
    title: 'ds-searchable-select with multiple',
    filled: `<ds-searchable-select label="Field" name="field" multiple options='${OPTIONS}' values='["alpha","beta"]'></ds-searchable-select>`,
    emptyRequired: `<ds-searchable-select error="Fill this in." label="Field" name="field" multiple options='${OPTIONS}' required></ds-searchable-select>`,
    filledEntries: ['alpha', 'beta'],
    changedEntries: ['beta', 'gamma'],
    changeValue: () => {
      document.querySelector<HTMLElement & { values: string[] }>('#scope ds-searchable-select')!.values = [
        'beta',
        'gamma',
      ];
    },
  },
  {
    title: 'ds-searchable-select',
    filled: `<ds-searchable-select label="Field" name="field" options='${OPTIONS}' value="beta"></ds-searchable-select>`,
    emptyRequired: `<ds-searchable-select error="Fill this in." label="Field" name="field" options='${OPTIONS}' required></ds-searchable-select>`,
    filledEntries: ['beta'],
    changedEntries: ['gamma'],
    changeValue: () => {
      document.querySelector<HTMLElement & { value: string }>('#scope ds-searchable-select')!.value = 'gamma';
    },
  },
  {
    title: 'ds-checkbox',
    filled: '<ds-checkbox name="field" checkbox-value="yes" checked>Agree</ds-checkbox>',
    emptyRequired: '<ds-checkbox error="Fill this in." name="field" checkbox-value="yes" required>Agree</ds-checkbox>',
    filledEntries: ['yes'],
    changedEntries: [],
    changeValue: () => {
      const checkbox = document.querySelector<HTMLElement & { checked: boolean }>('#scope ds-checkbox')!;
      checkbox.checked = !checkbox.checked;
    },
  },
  ...RADIO_CASES,
  {
    title: 'ds-checkbox-group',
    filled: `<ds-checkbox-group label="Field" name="field" value='["email"]'>
      <ds-checkbox checkbox-value="email">Email</ds-checkbox><ds-checkbox checkbox-value="sms">SMS</ds-checkbox>
    </ds-checkbox-group>`,
    emptyRequired: `<ds-checkbox-group error="Fill this in." label="Field" name="field" required>
      <ds-checkbox checkbox-value="email">Email</ds-checkbox><ds-checkbox checkbox-value="sms">SMS</ds-checkbox>
    </ds-checkbox-group>`,
    filledEntries: ['email'],
    changedEntries: ['sms'],
    changeValue: () => {
      document.querySelector<HTMLElement & { value: string[] }>('#scope ds-checkbox-group')!.value = ['sms'];
    },
  },
  {
    title: 'ds-segmented-control',
    filled: `<ds-segmented-control label="Field" name="field" options='${OPTIONS}' value="beta"></ds-segmented-control>`,
    emptyRequired: `<ds-segmented-control error="Fill this in." label="Field" name="field" options='${OPTIONS}' required></ds-segmented-control>`,
    filledEntries: ['beta'],
    changedEntries: ['gamma'],
    changeValue: () => {
      document.querySelector<HTMLElement & { value: string }>('#scope ds-segmented-control')!.value = 'gamma';
    },
  },
  {
    title: 'ds-range-input',
    filled: '<ds-range-input label="Field" name="field" value="30"></ds-range-input>',
    emptyRequired: null,
    filledEntries: ['30'],
    changedEntries: ['70'],
    changeValue: () => {
      document.querySelector<HTMLElement & { value: string }>('#scope ds-range-input')!.value = '70';
    },
  },
  {
    title: 'ds-color-picker',
    filled: '<ds-color-picker label="Field" name="field" value="#ff0000"></ds-color-picker>',
    emptyRequired: '<ds-color-picker error="Fill this in." label="Field" name="field" required></ds-color-picker>',
    filledEntries: ['#FF0000'],
    changedEntries: ['#00FF00'],
    changeValue: () => {
      document.querySelector<HTMLElement & { value: string }>('#scope ds-color-picker')!.value = '#00ff00';
    },
  },
  ...NATIVE_CASES,
];
