import { buildSubmittedEntries } from './multiple-values.js';

interface KnownValuesHost {
  name: string;
  multiple: boolean;
  value: FormDataEntryValue | null;
  values: string[];
  options: ReadonlyArray<{ value: string }>;
}

export function findKnownValues(host: KnownValuesHost): string[] {
  const known = new Set(host.options.map((option) => option.value));
  const chosen = host.multiple ? host.values : [typeof host.value === 'string' ? host.value : ''];
  return chosen.filter((value) => known.has(value));
}

export function buildKnownSubmission(host: KnownValuesHost): FormData | string | null {
  const known = findKnownValues(host);
  if (host.multiple) {
    return buildSubmittedEntries(host.name, known);
  }
  return known[0] ?? null;
}
