import type { GroupDisabledTracker } from '../../shared/group-disabled.js';

export type CheckboxEl = HTMLElement & { checked?: boolean; checkboxValue?: string; syncValidity?: () => void };

interface CheckboxGroupState {
  name: string;
  value: string[];
  required: boolean;
  disabled: boolean;
}

export function getCheckboxValue(box: CheckboxEl): string {
  return box.checkboxValue ?? box.getAttribute('checkbox-value') ?? '';
}

export function findCheckedValues(boxes: CheckboxEl[]): string[] {
  const checked = boxes.filter((box) => box.checked === true || box.hasAttribute('checked'));
  return checked.map(getCheckboxValue).filter(Boolean);
}

function toggleAttribute(box: CheckboxEl, name: string, present: boolean): void {
  if (present) {
    box.setAttribute(name, '');
  } else {
    box.removeAttribute(name);
  }
}

export function wireCheckboxes(
  boxes: CheckboxEl[],
  group: CheckboxGroupState,
  disabledTracker: GroupDisabledTracker,
  syncChecked: boolean,
): void {
  boxes.forEach((box) => {
    if (group.name) {
      box.setAttribute('name', group.name);
    }
    toggleAttribute(box, 'required', group.required);
    disabledTracker.sync(box, group.disabled);
    if (syncChecked) {
      toggleAttribute(box, 'checked', group.value.includes(getCheckboxValue(box)));
    }
  });
}
