import type { GroupDisabledTracker } from '../../shared/group-disabled.js';
import { resolveRovingTarget } from '../../shared/roving-focus.js';

export type RadioEl = HTMLElement & {
  checked?: boolean;
  syncValidity?: () => void;
  radioValue?: string;
  tabStop?: boolean;
  focus(options?: FocusOptions): void;
};

interface RadioGroupState {
  name: string;
  value: string;
  required: boolean;
  disabled: boolean;
}

export function getRadioValue(radio: RadioEl): string {
  return radio.radioValue ?? radio.getAttribute('radio-value') ?? '';
}

function isRadioDisabled(radio: RadioEl | undefined): boolean {
  return radio ? radio.matches(':disabled') || radio.hasAttribute('disabled') : true;
}

export function findCheckedRadio(radios: RadioEl[]): RadioEl | undefined {
  return radios.find((radio) => radio.checked === true || radio.hasAttribute('checked'));
}

function findTabStopIndex(radios: RadioEl[], value: string): number {
  const selectedIndex = radios.findIndex((radio) => getRadioValue(radio) === value);
  if (selectedIndex >= 0 && !isRadioDisabled(radios[selectedIndex])) {
    return selectedIndex;
  }
  return radios.findIndex((radio) => !radio.hasAttribute('disabled'));
}

function toggleAttribute(radio: RadioEl, name: string, present: boolean): void {
  if (present) {
    radio.setAttribute(name, '');
  } else {
    radio.removeAttribute(name);
  }
}

export function wireRadios(
  radios: RadioEl[],
  group: RadioGroupState,
  disabledTracker: GroupDisabledTracker,
  syncChecked: boolean,
): void {
  radios.forEach((radio) => disabledTracker.sync(radio, group.disabled));
  const tabStopIndex = findTabStopIndex(radios, group.value);
  radios.forEach((radio, index) => {
    if (group.name) {
      radio.setAttribute('name', group.name);
    }
    toggleAttribute(radio, 'required', group.required);
    radio.tabStop = index === tabStopIndex;
    if (syncChecked) {
      toggleAttribute(radio, 'checked', getRadioValue(radio) === group.value);
    }
  });
}

export function findRadioForKey(key: string, radios: RadioEl[], value: string): RadioEl | undefined {
  const target = resolveRovingTarget({
    key,
    currentIndex: radios.findIndex((radio) => getRadioValue(radio) === value),
    count: radios.length,
    isDisabled: (index) => isRadioDisabled(radios[index]),
  });
  return target === null ? undefined : radios[target];
}
