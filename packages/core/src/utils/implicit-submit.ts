function isNativeSubmitButton(element: Element): element is HTMLButtonElement | HTMLInputElement {
  if (element instanceof HTMLButtonElement) {
    return element.type === 'submit';
  }
  return element instanceof HTMLInputElement && (element.type === 'submit' || element.type === 'image');
}

function isBefore(first: Element, second: Element): boolean {
  return (first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
}

function findDefaultButton(form: HTMLFormElement): HTMLElement | null {
  const nativeButton = Array.from(form.elements).find(isNativeSubmitButton) ?? null;
  const dsButton = form.querySelector<HTMLElement>('ds-button[type="submit"]');
  if (nativeButton === null || dsButton === null) {
    return nativeButton ?? dsButton;
  }
  return isBefore(dsButton, nativeButton) ? dsButton : nativeButton;
}

function isButtonInoperable(button: HTMLElement): boolean {
  return button.matches(':disabled') || button.hasAttribute('disabled') || button.hasAttribute('loading');
}

function requestSubmit(form: HTMLFormElement): void {
  if (typeof form.requestSubmit === 'function') {
    form.requestSubmit();
  } else {
    form.submit();
  }
}

export function submitImplicitly(form: HTMLFormElement): void {
  const button = findDefaultButton(form);
  if (button === null) {
    requestSubmit(form);
    return;
  }
  if (isButtonInoperable(button)) {
    return;
  }
  if (isNativeSubmitButton(button)) {
    button.click();
    return;
  }
  requestSubmit(form);
}
