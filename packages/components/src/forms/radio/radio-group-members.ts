interface GroupedRadio extends HTMLElement {
  name: string;
  form: HTMLFormElement | null;
}

function escapeName(value: string): string {
  if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
    return CSS.escape(value);
  }
  return value.replaceAll('"', '\\"');
}

function findSearchScope(radio: GroupedRadio): ParentNode | null {
  const scope = radio.form ?? radio.getRootNode();
  if (scope instanceof HTMLElement || scope instanceof ShadowRoot || scope instanceof Document) {
    return scope;
  }
  return null;
}

export function findRadioGroupMembers<TRadio extends GroupedRadio>(radio: TRadio): TRadio[] {
  const scope = findSearchScope(radio);
  if (!radio.name || !scope) {
    return [radio];
  }
  const members = Array.from(scope.querySelectorAll<TRadio>(`ds-radio[name="${escapeName(radio.name)}"]`));
  return members.includes(radio) ? members : [radio, ...members];
}
