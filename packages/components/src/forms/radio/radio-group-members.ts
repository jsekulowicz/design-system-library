interface GroupedRadio extends HTMLElement {
  name: string;
  form: HTMLFormElement | null;
}

function findSearchScope(radio: GroupedRadio): ParentNode | null {
  const root = radio.getRootNode();
  if (root instanceof HTMLElement || root instanceof ShadowRoot || root instanceof Document) {
    return root;
  }
  return null;
}

export function findRadioGroupMembers<TRadio extends GroupedRadio>(radio: TRadio, name = radio.name): TRadio[] {
  const scope = findSearchScope(radio);
  if (!name || !scope) {
    return [radio];
  }
  const radios = Array.from(scope.querySelectorAll<TRadio>('ds-radio'));
  const members = radios.filter((member) => member.name === name && member.form === radio.form);
  return members.includes(radio) || name !== radio.name ? members : [radio, ...members];
}
