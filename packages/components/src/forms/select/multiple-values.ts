import type { SubmittedFormValue } from '@jsekulowicz/ds-core';

interface MultipleValueHost {
  name: string;
  values: string[];
  value: FormDataEntryValue | null;
  setSubmittedValue(value: SubmittedFormValue): void;
}

export function readDefaultValues(element: HTMLElement): string[] {
  const text = element.getAttribute('values');
  if (text === null) {
    return [];
  }
  return (JSON.parse(text) as unknown[]).map(String);
}

export function buildSubmittedEntries(name: string, values: readonly string[]): FormData | null {
  if (values.length === 0 || !name) {
    return null;
  }
  const entries = new FormData();
  values.forEach((value) => entries.append(name, value));
  return entries;
}

export function syncValueWithValues(host: MultipleValueHost): void {
  host.value = host.values.join(',');
  host.setSubmittedValue(buildSubmittedEntries(host.name, host.values));
}
