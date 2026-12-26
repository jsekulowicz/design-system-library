import type { GroupMemberTracker } from '../../shared/group-members.js';

export type CheckboxEl = HTMLElement & {
  checked?: boolean;
  disabled?: boolean;
  checkboxValue?: string;
  syncValidity?: () => void;
};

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

export function wireCheckboxes(
  boxes: CheckboxEl[],
  group: CheckboxGroupState,
  memberTracker: GroupMemberTracker,
  syncChecked: boolean,
): void {
  boxes.forEach((box) => {
    memberTracker.sync(box, group);
    if (syncChecked) {
      box.toggleAttribute('checked', group.value.includes(getCheckboxValue(box)));
    }
  });
}
