import type { FormControlCase } from './form-control-cases.js';

export const NATIVE_CASES: FormControlCase[] = [
  {
    title: 'native input, as the reference,',
    filled: '<input name="field" value="Ada" />',
    emptyRequired: '<input name="field" required />',
    filledEntries: ['Ada'],
    changedEntries: ['Grace'],
    changeValue: () => {
      document.querySelector<HTMLInputElement>('#scope input')!.value = 'Grace';
    },
    hasNoErrorState: true,
  },
  {
    title: 'native select, as the reference,',
    filled:
      '<select name="field"><option value="">None</option><option value="beta" selected>Beta</option><option value="gamma">Gamma</option></select>',
    emptyRequired:
      '<select name="field" required><option value="">None</option><option value="beta">Beta</option><option value="gamma">Gamma</option></select>',
    filledEntries: ['beta'],
    changedEntries: ['gamma'],
    changeValue: () => {
      document.querySelector<HTMLSelectElement>('#scope select')!.value = 'gamma';
    },
    hasNoErrorState: true,
  },
  {
    title: 'native checkbox, as the reference,',
    filled: '<input type="checkbox" name="field" value="yes" checked />',
    emptyRequired: '<input type="checkbox" name="field" value="yes" required />',
    filledEntries: ['yes'],
    changedEntries: [],
    changeValue: () => {
      const checkbox = document.querySelector<HTMLInputElement>('#scope input')!;
      checkbox.checked = !checkbox.checked;
    },
    hasNoErrorState: true,
  },
];
