import type { PropertyValues } from 'lit';

interface MultipleValueHost {
  name: string;
  multiple: boolean;
  values: string[];
  value: FormDataEntryValue | null;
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
}

function hasSwitchedSelectionMode(changed: PropertyValues): boolean {
  return changed.has('multiple') && changed.get('multiple') !== undefined;
}

export function carrySelectionAcrossModes(host: MultipleValueHost, changed: PropertyValues): void {
  if (!hasSwitchedSelectionMode(changed)) {
    return;
  }
  if (host.multiple && host.values.length === 0) {
    host.values = typeof host.value === 'string' && host.value !== '' ? [host.value] : [];
  }
  if (!host.multiple && host.values.length > 0) {
    host.value = host.values[0] ?? '';
    host.values = [];
  }
}
