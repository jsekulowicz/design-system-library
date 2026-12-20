import { describe, expect, it } from 'vitest';
import './forms/searchable-select/define.js';

const sources = import.meta.glob<string>(['./**/*.ts', '!./**/*.test.ts', '!./registration.ts'], {
  eager: true,
  query: '?raw',
  import: 'default',
});

describe('the define modules', () => {
  it('register ds-searchable-select without loading ds-select, since the two share only the option element', () => {
    expect(customElements.get('ds-searchable-select')).toBeDefined();
    expect(customElements.get('ds-select-option')).toBeDefined();
    expect(customElements.get('ds-select')).toBeUndefined();
  });

  it('are the only modules that register elements, since "sideEffects" lets bundlers drop any other file', () => {
    const registering = Object.keys(sources).filter((path) => sources[path]?.includes('defineCustomElement('));

    expect(registering.length).toBeGreaterThan(0);
    expect(registering.filter((path) => !path.endsWith('/define.ts'))).toEqual([]);
  });
});
