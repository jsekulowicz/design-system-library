interface MultipleValueHost {
  values: string[];
  value: FormDataEntryValue | null;
  setSubmittedValue(value: FormDataEntryValue | null): void;
}

export function readDefaultValues(element: HTMLElement): string[] {
  const text = element.getAttribute('values');
  if (text === null) {
    return [];
  }
  return (JSON.parse(text) as unknown[]).map(String);
}

export function syncValueWithValues(host: MultipleValueHost): void {
  host.value = host.values.join(',');
  host.setSubmittedValue(host.values.length > 0 ? host.value : null);
}
