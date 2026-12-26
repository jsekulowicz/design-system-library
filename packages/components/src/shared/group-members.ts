interface GroupSettings {
  name: string;
  disabled: boolean;
  required: boolean;
}

export class GroupMemberTracker {
  readonly #disabledByGroup = new WeakSet<Element>();

  sync(child: Element, group: GroupSettings): void {
    if (group.name) {
      child.setAttribute('name', group.name);
    }
    this.#syncDisabled(child, group.disabled);
    child.toggleAttribute('required', group.required);
  }

  #syncDisabled(child: Element, groupDisabled: boolean): void {
    if (groupDisabled && !child.hasAttribute('disabled')) {
      this.#disabledByGroup.add(child);
      child.setAttribute('disabled', '');
    } else if (!groupDisabled && this.#disabledByGroup.delete(child)) {
      child.removeAttribute('disabled');
    }
  }
}
