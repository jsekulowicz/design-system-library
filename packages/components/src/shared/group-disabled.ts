export class GroupDisabledTracker {
  readonly #disabledByGroup = new WeakSet<Element>();

  sync(child: Element, groupDisabled: boolean): void {
    if (groupDisabled && !child.hasAttribute('disabled')) {
      this.#disabledByGroup.add(child);
      child.setAttribute('disabled', '');
    } else if (!groupDisabled && this.#disabledByGroup.delete(child)) {
      child.removeAttribute('disabled');
    }
  }
}
